Add-Type -AssemblyName System.Drawing
$dir = "c:\Users\dellp\Downloads\b_y3o9RWfiFbV\public\rooms"
$tif1 = "$dir\RH_ALGBR_diplomatic_suite_king.tif"
$jpg1 = "$dir\Suite_Diplomatique.jpg"
if (Test-Path $tif1) {
  $img1 = [System.Drawing.Image]::FromFile($tif1)
  $img1.Save($jpg1, [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $img1.Dispose()
  Write-Host "Converted Diplomatic"
}
$tif2 = "$dir\RH_ALGBR_presidential_suite_king.tif"
$jpg2 = "$dir\Suite_Presidentielle.jpg"
if (Test-Path $tif2) {
  $img2 = [System.Drawing.Image]::FromFile($tif2)
  $img2.Save($jpg2, [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $img2.Dispose()
  Write-Host "Converted Presidential"
}
