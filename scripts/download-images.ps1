# Downloads every Unsplash photo used by the site into public/images
# so the app no longer depends on the external CDN at runtime.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$ids = @(
  '1566073771259-6a8506099945',
  '1520250497591-112f2f40a3f4',
  '1571896349842-33c89424de2d',
  '1590490360182-c33d57733427',
  '1611892440504-42a792e24d32',
  '1631049307264-da0ec9d70304',
  '1564501049412-61c2a3083791',
  '1582719508461-905c673771fd',
  '1551882547-ff40c63fe5fa',
  '1502672260266-1c1ef2d93688',
  '1445019980597-93fa8acb246c',
  '1600585154340-be6161a56a0c',
  '1600566753086-00f18fb6b3ea',
  '1618221195710-dd6b41faaea6',
  '1600210492486-724fe5c67fb0',
  '1613490493576-7fde63acd811',
  '1568605114967-8130f3a36994',
  '1542314831-068cd1dbfeeb',
  '1571003123894-1f0594d2b5d9',
  '1566665797739-1674de7a421a',
  '1512917774080-9991f1c4c750',
  '1596394516093-501ba68a0ba6',
  '1600596542815-ffad4c1539a9',
  '1560448204-e02f11c3d0e2',
  '1570129477492-45c003edd2be',
  '1493809842364-78817add7ffb',
  '1586023492125-27b2c045efd7',
  '1618773928121-c32242e63f39',
  '1605559424843-9e4c228bf1c2',
  '1550355291-bbee04a92027',
  '1600607687939-ce8a6c25118c',
  '1600566752355-35792bedcfea',
  '1600607687920-4e2a09cf159d'
)

$outDir = Join-Path $PSScriptRoot '..\public\images'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$failed = @()
foreach ($id in $ids) {
  $dest = Join-Path $outDir ('photo-' + $id + '.jpg')
  if ((Test-Path $dest) -and ((Get-Item $dest).Length -gt 10000)) {
    Write-Output "skip  $id"
    continue
  }

  $url = 'https://images.unsplash.com/photo-' + $id + '?fm=jpg&fit=crop&w=1400&q=75'
  $ok = $false
  for ($attempt = 1; $attempt -le 3 -and -not $ok; $attempt++) {
    try {
      Invoke-WebRequest -Uri $url -OutFile $dest -TimeoutSec 90 -UseBasicParsing `
        -Headers @{ 'User-Agent' = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      $size = (Get-Item $dest).Length
      if ($size -gt 10000) {
        Write-Output ("ok    {0} {1} bytes" -f $id, $size)
        $ok = $true
      } else {
        Remove-Item $dest -ErrorAction SilentlyContinue
        Write-Output ("retry {0} (file too small: {1} bytes)" -f $id, $size)
        Start-Sleep -Seconds 2
      }
    } catch {
      Remove-Item $dest -ErrorAction SilentlyContinue
      Write-Output ("retry {0} (attempt {1}/3): {2}" -f $id, $attempt, $_.Exception.Message)
      Start-Sleep -Seconds 3
    }
  }
  if (-not $ok) { $failed += $id }
}

Write-Output ''
if ($failed.Count -gt 0) {
  Write-Output ("FAILED: {0}" -f ($failed -join ', '))
  exit 1
}
Write-Output ("All {0} images downloaded to {1}" -f $ids.Count, (Resolve-Path $outDir))
