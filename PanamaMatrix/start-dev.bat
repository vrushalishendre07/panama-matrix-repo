@echo off
echo Start MySQL first: docker compose up -d mysql
echo Then open two terminals:
echo   1) cd backend ^&^& mvn spring-boot:run
echo   2) cd frontend ^&^& npm install ^&^& npm run dev
pause
