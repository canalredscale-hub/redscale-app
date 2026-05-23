$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$web = Join-Path $root "MVP\web"
$required = @(
  (Join-Path $root "README.md"),
  (Join-Path $root "RUN-MVP.cmd"),
  (Join-Path $root "RUN-MVP.command"),
  (Join-Path $web "package.json"),
  (Join-Path $root "MVP\automation\pyproject.toml")
)

foreach ($item in $required) {
  if (-not (Test-Path $item)) {
    throw "Arquivo obrigatório ausente: $item"
  }
}

Push-Location $web

try {
  npm.cmd run db:seed | Out-Host
  npm.cmd run lint | Out-Host
  npm.cmd run build | Out-Host

  $process = Start-Process `
    -FilePath "cmd.exe" `
    -ArgumentList "/c", "npm.cmd run dev -- --hostname 127.0.0.1 --port 3000" `
    -WorkingDirectory $web `
    -WindowStyle Hidden `
    -PassThru

  try {
    $ready = $false

    for ($attempt = 0; $attempt -lt 15; $attempt++) {
      Start-Sleep -Seconds 2

      try {
        $response = Invoke-WebRequest -Uri "http://127.0.0.1:3000/api/health" -UseBasicParsing -TimeoutSec 5
        if ($response.StatusCode -eq 200) {
          $ready = $true
          $response.Content | Out-Host
          break
        }
      } catch {
      }
    }

    if (-not $ready) {
      throw "Healthcheck não respondeu em http://127.0.0.1:3000/api/health"
    }
  } finally {
    if ($process -and -not $process.HasExited) {
      Stop-Process -Id $process.Id -Force
    }
  }
} finally {
  Pop-Location
}
