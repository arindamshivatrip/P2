package com.light.headscan

import android.util.Log
import java.io.BufferedWriter
import java.io.OutputStream
import java.io.OutputStreamWriter

object MeshExporter {

    private const val TAG = "LS.Export"

    data class Result(val triangles: Int, val uniqueVerts: Int)

    /**
     * Writes mesh data to an indexed .obj file with vertex welding.
     *
     * Input is interleaved [x,y,z, nx,ny,nz, ...] in meters (one entry per triangle corner).
     * Adjacent triangles from marching cubes share edge positions but emit duplicate vertex
     * entries; this pass deduplicates them at 0.1 mm resolution and averages normals.
     *
     * Output is a standard indexed OBJ (v + vn + f v//vn) usable in MeshLab / Blender.
     */
    fun exportObj(
        meshData: FloatArray,
        outputStream: OutputStream,
        filename: String = "head_scan.obj"
    ): Result {
        val rawTriangles = meshData.size / 27  // 27 floats per triangle (3 × [x,y,z,nx,ny,nz,r,g,b])
        Log.i(TAG, "Exporting: $rawTriangles raw triangles (with color) → welding vertices…")

        // ── Vertex welding ────────────────────────────────────────────────
        // Quantise position to 0.1 mm (in meter units: 0.0001 m).
        // Two vertices closer than 0.1 mm share the same index.
        val QUANT = 10000  // 1/0.0001 = 10000 steps per metre

        data class Key(val x: Int, val y: Int, val z: Int)

        val vertexMap   = HashMap<Key, Int>(rawTriangles * 2)
        val positions   = ArrayList<FloatArray>(rawTriangles)  // [x,y,z] metres
        val normSums    = ArrayList<FloatArray>(rawTriangles)  // accumulated normal
        val colorSums   = ArrayList<FloatArray>(rawTriangles)  // accumulated [r,g,b] 0-1
        val colorCounts = ArrayList<Int>(rawTriangles)
        val faceIndices = ArrayList<Triple<Int,Int,Int>>(rawTriangles)

        var i = 0
        var degenerateSkipped = 0
        while (i + 26 < meshData.size) {
            // Each vertex: [x,y,z, nx,ny,nz, r,g,b] = 9 floats; triangle = 27 floats
            val ax = meshData[i];    val ay = meshData[i+1];  val az = meshData[i+2]
            val anx= meshData[i+3];  val any= meshData[i+4];  val anz= meshData[i+5]
            val ar = meshData[i+6];  val ag = meshData[i+7];  val ab = meshData[i+8]
            val bx = meshData[i+9];  val by = meshData[i+10]; val bz = meshData[i+11]
            val bnx= meshData[i+12]; val bny= meshData[i+13]; val bnz= meshData[i+14]
            val br = meshData[i+15]; val bg = meshData[i+16]; val bb = meshData[i+17]
            val cx = meshData[i+18]; val cy = meshData[i+19]; val cz = meshData[i+20]
            val cnx= meshData[i+21]; val cny= meshData[i+22]; val cnz= meshData[i+23]
            val cr = meshData[i+24]; val cg = meshData[i+25]; val cb = meshData[i+26]
            i += 27

            fun addVertex(x: Float, y: Float, z: Float,
                          nx: Float, ny: Float, nz: Float,
                          r: Float,  g: Float,  b: Float): Int {
                val key = Key((x * QUANT).toInt(), (y * QUANT).toInt(), (z * QUANT).toInt())
                val existing = vertexMap[key]
                if (existing != null) {
                    normSums[existing][0]  += nx; normSums[existing][1]  += ny; normSums[existing][2]  += nz
                    colorSums[existing][0] += r;  colorSums[existing][1] += g;  colorSums[existing][2] += b
                    colorCounts[existing]++
                    return existing
                }
                val idx = positions.size
                vertexMap[key] = idx
                positions.add(floatArrayOf(x, y, z))
                normSums.add(floatArrayOf(nx, ny, nz))
                colorSums.add(floatArrayOf(r, g, b))
                colorCounts.add(1)
                return idx
            }

            val ia = addVertex(ax, ay, az, anx, any, anz, ar, ag, ab)
            val ib = addVertex(bx, by, bz, bnx, bny, bnz, br, bg, bb)
            val ic = addVertex(cx, cy, cz, cnx, cny, cnz, cr, cg, cb)

            if (ia == ib || ib == ic || ia == ic) { degenerateSkipped++; continue }
            faceIndices.add(Triple(ia, ib, ic))
        }

        val uniqueVerts = positions.size
        val triangles   = faceIndices.size
        Log.i(TAG, "Welded: $uniqueVerts unique verts, $triangles faces ($degenerateSkipped degenerate skipped)")

        // ── Taubin smoothing ──────────────────────────────────────────────
        // Reduces marching-cubes stairstepping from 5mm TSDF voxels.
        // Alternating λ (smooth) / μ (re-inflate) steps preserve volume.
        val SMOOTH_ITER = 10
        val LAMBDA      =  0.50f
        val MU          = -0.53f

        // Build unique per-vertex adjacency from face list
        val adjSets = Array(uniqueVerts) { HashSet<Int>(8) }
        for ((ia, ib, ic) in faceIndices) {
            adjSets[ia].add(ib); adjSets[ia].add(ic)
            adjSets[ib].add(ia); adjSets[ib].add(ic)
            adjSets[ic].add(ia); adjSets[ic].add(ib)
        }

        // Pre-allocate swap buffer so Jacobi update doesn't read modified positions
        val smoothBuf = Array(uniqueVerts) { FloatArray(3) }
        repeat(SMOOTH_ITER) { iter ->
            val factor = if (iter % 2 == 0) LAMBDA else MU
            for (idx in 0 until uniqueVerts) {
                val neighbors = adjSets[idx]
                val p = positions[idx]
                if (neighbors.isEmpty()) {
                    smoothBuf[idx][0] = p[0]; smoothBuf[idx][1] = p[1]; smoothBuf[idx][2] = p[2]
                    continue
                }
                var sx = 0f; var sy = 0f; var sz = 0f
                for (n in neighbors) { val q = positions[n]; sx += q[0]; sy += q[1]; sz += q[2] }
                val cnt = neighbors.size.toFloat()
                smoothBuf[idx][0] = p[0] + factor * (sx / cnt - p[0])
                smoothBuf[idx][1] = p[1] + factor * (sy / cnt - p[1])
                smoothBuf[idx][2] = p[2] + factor * (sz / cnt - p[2])
            }
            // Swap references: old positions become the buffer for next iteration
            for (idx in 0 until uniqueVerts) {
                val tmp = positions[idx]; positions[idx] = smoothBuf[idx]; smoothBuf[idx] = tmp
            }
        }
        Log.i(TAG, "Taubin smooth: $SMOOTH_ITER iters λ=$LAMBDA μ=$MU done")

        // Recompute normals from smoothed positions (face normals → accumulate per vertex)
        for (ns in normSums) { ns[0] = 0f; ns[1] = 0f; ns[2] = 0f }
        for ((ia, ib, ic) in faceIndices) {
            val a = positions[ia]; val b = positions[ib]; val c = positions[ic]
            val ux = b[0]-a[0]; val uy = b[1]-a[1]; val uz = b[2]-a[2]
            val vx = c[0]-a[0]; val vy = c[1]-a[1]; val vz = c[2]-a[2]
            val nx = uy*vz - uz*vy; val ny = uz*vx - ux*vz; val nz = ux*vy - uy*vx
            normSums[ia][0] += nx; normSums[ia][1] += ny; normSums[ia][2] += nz
            normSums[ib][0] += nx; normSums[ib][1] += ny; normSums[ib][2] += nz
            normSums[ic][0] += nx; normSums[ic][1] += ny; normSums[ic][2] += nz
        }

        // ── Write OBJ ─────────────────────────────────────────────────────
        BufferedWriter(OutputStreamWriter(outputStream, Charsets.UTF_8)).use { w ->
            w.write("# LIGHT Head Scan\n")
            w.write("# Unique vertices: $uniqueVerts\n")
            w.write("# Triangles: $triangles\n\n")

            // Vertex positions (metres → mm) with per-vertex RGB color (0-1 float, OBJ extension)
            for (idx2 in positions.indices) {
                val p  = positions[idx2]
                val cs = colorSums[idx2]
                val cnt = colorCounts[idx2].toFloat()
                val r = (cs[0] / cnt).coerceIn(0f, 1f)
                val g = (cs[1] / cnt).coerceIn(0f, 1f)
                val b = (cs[2] / cnt).coerceIn(0f, 1f)
                w.write("v ${fmtM(p[0])} ${fmtM(p[1])} ${fmtM(p[2])} ${fmtC(r)} ${fmtC(g)} ${fmtC(b)}\n")
            }
            w.newLine()

            // Averaged vertex normals
            for (ns in normSums) {
                val len = Math.sqrt((ns[0]*ns[0] + ns[1]*ns[1] + ns[2]*ns[2]).toDouble()).toFloat()
                if (len > 1e-7f) { ns[0] /= len; ns[1] /= len; ns[2] /= len }
                w.write("vn ${fmt(ns[0])} ${fmt(ns[1])} ${fmt(ns[2])}\n")
            }
            w.newLine()

            // Indexed faces (1-based)
            for ((ia, ib, ic) in faceIndices) {
                val a = ia + 1; val b = ib + 1; val c = ic + 1
                w.write("f $a//$a $b//$b $c//$c\n")
            }
        }

        Log.i(TAG, "Mesh written: $triangles triangles, $uniqueVerts verts → $filename")
        return Result(triangles, uniqueVerts)
    }

    private fun fmtM(v: Float): String = "%.4f".format(v * 1000f)
    private fun fmt(v: Float):  String = "%.5f".format(v)
    private fun fmtC(v: Float): String = "%.4f".format(v)
}
