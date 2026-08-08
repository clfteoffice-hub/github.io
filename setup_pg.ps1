# Elevate this script. Resets PG14 (port 5433) postgres password and creates vtiltc DB.
$ErrorActionPreference = 'Stop'
$pgBin = "C:\Program Files\PostgreSQL\14\bin"
$dataDir = "C:\Program Files\PostgreSQL\14\data"
$hba = "$dataDir\pg_hba.conf"

Write-Output "1. Reloading PG14 config to apply trust auth..."
& "$pgBin\pg_ctl.exe" reload -D $dataDir | Out-Null
Start-Sleep -Seconds 3

Write-Output "2. Setting postgres password..."
& "$pgBin\psql.exe" -U postgres -h 127.0.0.1 -p 5433 -c "ALTER USER postgres WITH PASSWORD 'postgres';"
Start-Sleep -Seconds 1

Write-Output "3. Creating vtiltc database..."
$exists = & "$pgBin\psql.exe" -U postgres -h 127.0.0.1 -p 5433 -tAc "SELECT 1 FROM pg_database WHERE datname='vtiltc'"
if ($exists.Trim() -ne "1") {
    & "$pgBin\psql.exe" -U postgres -h 127.0.0.1 -p 5433 -c "CREATE DATABASE vtiltc;"
    Write-Output "Database vtiltc created."
} else {
    Write-Output "Database vtiltc already exists."
}

Write-Output "4. Restoring pg_hba.conf to scram-sha-256..."
Copy-Item "$hba.bak" $hba -Force
& "$pgBin\pg_ctl.exe" reload -D $dataDir | Out-Null
Start-Sleep -Seconds 2

Write-Output "5. Verifying connection with password..."
& "$env:PGPASSWORD" 2>$null
$env:PGPASSWORD = "postgres"
& "$pgBin\psql.exe" -U postgres -h 127.0.0.1 -p 5433 -c "SELECT version();"
Remove-Item Env:PGPASSWORD

Write-Output "DONE - PostgreSQL (port 5433) ready with password 'postgres'"
