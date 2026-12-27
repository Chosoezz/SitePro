# SitePro

Modelo estático em português para pequenas empresas. A VoltPro e os serviços apresentados são fictícios. As cinco imagens WebP foram geradas por IA e são ilustrativas.

## Executar

Abra `index.html` diretamente em um navegador moderno com JavaScript habilitado. Mantenha os arquivos juntos. Não há instalação, compilação ou conexão obrigatória. Se preferir usar um servidor e já tiver Python 3, execute `python3 -m http.server 8000 --bind 127.0.0.1` nesta pasta e abra http://127.0.0.1:8000. Use Ctrl+C para encerrar.

## Adaptar para um cliente

1. Edite o objeto `empresa` no início de `script.js`. Ajuste nome, segmento, as duas partes do título, resumo, apresentação e diferenciais. O título da página e a descrição de SEO usam esses dados.
2. Em `servicos`, cada linha contém identificador do ícone SVG, título e descrição. Use títulos únicos. O formulário recebe as mesmas opções. Os ícones estão definidos em `index.html`.
3. Em `galeria`, informe arquivo local e legenda. Substitua também `eletricista.webp` e `empresa.webp` por fotos autorizadas em proporção 3:2. Revise o texto alternativo, o título e a descrição de reserva no HTML.
4. Ajuste as cores em `:root` no início de `style.css`. Verifique contraste e legibilidade em telas estreitas.
5. Após substituir os exemplos por informações confirmadas, defina `demonstracao: false` e preencha `whatsapp` com o número autorizado entre aspas, incluindo código do país e DDD, só dígitos. O botão abrirá o WhatsApp sem transmitir os dados do formulário. Em demonstração ou sem número válido, ele leva ao formulário local.

## Verificação

Teste o menu com Tab, Enter e Escape. Clique em um serviço e confira a seleção no formulário. Use dados fictícios e experimente telefones com e sem DDD. O formulário apenas valida os campos e mostra o resultado local, mesmo quando a demonstração da empresa está desativada. Para receber pedidos será preciso integrar um canal de envio e revisar os avisos antes da publicação.
