$dest   = "C:\Users\G14\Documents\LIGHT Internship Tests\ARCORE TEST\mesh_output"
$serial = "adb-4A170DLAQ004J0-QgquN9._adb-tls-connect._tcp"
New-Item -ItemType Directory -Force $dest | Out-Null

Write-Host "Finding latest scan..."
$remoteFile = (adb -s $serial shell "ls -t /storage/emulated/0/Download/LightHeadScans/*.obj 2>/dev/null" | Select-Object -First 1).Trim()

if (-not $remoteFile) {
    Write-Host "ERROR: No scan files found in Download/LightHeadScans/" -ForegroundColor Red
    exit 1
}

$filename = Split-Path $remoteFile -Leaf
Write-Host "Pulling: $filename"
adb -s $serial pull $remoteFile "$dest\$filename"

Write-Host "Pulling logcat..."
adb -s $serial logcat -d -v time LS.Main:I LS.Marker:I *:S > "$dest\scan_log.txt"

Write-Host "Done. Files in: $dest"
Get-ChildItem $dest | Select-Object Name, @{n='KB';e={[math]::Round($_.Length/1KB,1)}}
