@echo off
echo Starting LF Frontdesk Server...
echo.
echo Make sure MySQL is running first!
echo.
cd "LF-Frontdesk"
echo Running Spring Boot application...
mvnw.cmd spring-boot:run
pause

