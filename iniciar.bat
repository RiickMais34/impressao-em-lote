@echo off
chcp 65001 >nul

title Inicializador - Gerenciador de Impressões
cls

echo ========================================================
echo        INICIALIZADOR DO GERENCIADOR DE IMPRESSÕES       
echo ========================================================
echo.

REM 1. Verificar se o Node.js está instalado
where node >nul 2>&1
if %errorlevel% neq 0 goto :NO_NODE

REM 2. Instalar dependências se a pasta node_modules não existir
if not exist node_modules goto :INSTALL_DEPS

:START_APP
REM 3. Iniciar o servidor com a opção de abrir automaticamente no navegador
echo [INFO] Iniciando o servidor de desenvolvimento...
echo [INFO] O aplicativo será aberto automaticamente no seu navegador.
echo [INFO] Mantenha esta janela aberta enquanto estiver usando o aplicativo.
echo [INFO] Para fechar, feche esta janela ou pressione Ctrl + C no terminal.
echo.
call npm run dev
goto :EOF

:NO_NODE
echo [ERRO] O Node.js não foi encontrado no seu computador!
echo.
echo Este aplicativo precisa do Node.js para rodar.
echo Por favor, faça o download e instale a versão LTS recomendada.
echo Site oficial: https://nodejs.org/
echo.
echo Pressione qualquer tecla para abrir o site do Node.js e fechar...
pause >nul
start https://nodejs.org/
exit /b 1

:INSTALL_DEPS
echo [INFO] Pasta "node_modules" não encontrada.
echo [INFO] Instalando as dependências do projeto (isso pode levar alguns segundos)...
echo.
call npm install
if %errorlevel% neq 0 goto :INSTALL_FAIL
echo.
echo [OK] Dependências instaladas com sucesso!
echo.
goto :START_APP

:INSTALL_FAIL
echo.
echo [ERRO] Falha ao instalar as dependências. Verifique sua conexão com a internet.
echo.
pause
exit /b 1
