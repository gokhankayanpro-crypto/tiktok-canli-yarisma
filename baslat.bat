@echo off
chcp 65001 >nul
title Canlı bilgi yarışması
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo.
  echo  Node.js bulunamadı. https://nodejs.org adresinden kurup bu dosyayı tekrar çalıştır.
  echo.
  pause
  exit /b 1
)

rem Oyun zaten açıksa ikinci kez başlatma, sadece tarayıcıda göster
netstat -ano | findstr /r /c:":3000 .*LISTENING" >nul
if not errorlevel 1 (
  echo  Oyun zaten açık, tarayıcıda gösteriliyor...
  start "" msedge "http://localhost:3000" || start "" "http://localhost:3000"
  timeout /t 3 >nul
  exit /b 0
)

set KUR=
if not exist "node_modules\tiktok-live-connector" set KUR=1
rem Yeni sürümde gelen paketler (yapay zekâlı sunucu) eksikse de kur
if not exist "node_modules\@anthropic-ai\sdk" set KUR=1
if not exist "node_modules\sherpa-onnx-node" set KUR=1
if defined KUR (
  echo  İlk açılış: gerekli paketler kuruluyor, biraz bekle...
  call npm install --no-fund --no-audit
  if errorlevel 1 (
    echo.
    echo  Paketler kurulamadı. İnternet bağlantını kontrol edip tekrar dene.
    pause
    exit /b 1
  )
)

echo.
echo  Oyun açılıyor. Bu pencere açık kaldıkça oyun çalışır; kapatınca oyun da kapanır.
echo.
rem Sunucu ayağa kalksın diye tarayıcıyı 2 saniye sonra aç
rem Microsoft Edge'in ücretsiz doğal Türkçe sesleri (Emel, Ahmet) sunucunun konuşması için en iyisidir; Edge yoksa varsayılan tarayıcı açılır
start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 2; try { Start-Process msedge 'http://localhost:3000' -ErrorAction Stop } catch { Start-Process 'http://localhost:3000' }"
call npm start
echo.
echo  Oyun kapandı.
pause
