# DOMÍNIO — Plano de reconstrução do gameplay

## Meta
Criar uma experiência original de mundo aberto urbano para mobile com alto nível de imersão e liberdade. GTA VI é referência de ambição; não copiar personagens, mapa, áudio ou assets. Não confundir inspiração com equivalência técnica comprovada. Preservar menus aprovados da 1.4.7, progresso e versão funcional.

## Diagnóstico confirmado no código 1.4.8
O mundo é construído predominantemente com kits geométricos, materiais procedurais/fotográficos e uma grade de ruas; personagens usam rig procedural e veículos usam malhas geradas por seções. O pipeline Three.js/WebGL contém LOD, instâncias, resolução adaptativa e pós-processamento. Isso é uma base de protótipo, não um pipeline completo de produção AAA.

## Prioridade: fatia vertical
Construir e avaliar uma área urbana compacta e coerente antes de expandir o mapa. Uma avenida, cruzamento, quarteirão comercial, área residencial e interiores selecionados. Referência de escala humana, fachadas diversas, calçadas contínuas, placas contextualizadas, mobiliário urbano, materiais físicos e sinais de uso. Priorizar malhas autorais ou assets de licença verificada (glTF/GLB, materiais PBR e animações), com atribuições registradas quando exigidas. Não usar assets extraídos de jogos.

### Ordem de produção
1. Ambiente: geometria e materiais de alta qualidade, escala e composição, iluminação e detalhe à altura dos olhos.
2. Personagem: modelo articulado com proporções naturais, animações de caminhar, correr, entrar/sair de veículos e transições consistentes.
3. Veículos: modelos coerentes, suspensão, direção, rodas animadas, tráfego com faixas, cruzamentos e comportamento reativo.
4. Simulação: pedestres nas calçadas, rotinas, reações e interações, sem reduzir a liberdade de sandbox. Densidade visual e simulação independentes.
5. Narrativa: prólogo jogável e personagens recorrentes, objetivos opcionais, áudio ambiental e efeitos espacializados; preservar autonomia.
6. Desempenho: testar culling, batching, streaming, compressão de texturas e LODs em aparelhos reais, com qualidade escalável.

## Critérios de aceite propostos
- Capturas reais em terceira pessoa, ao nível da rua, de dia e à noite; nenhuma imagem conceitual deve ser vendida como captura do jogo.
- Testes reais de caminhada, condução, entrada em local e reações de pedestres, incluindo preservação do save.
- Meta inicial de 30 FPS sustentados em aparelho de referência definido com o jogador; medir frame time, memória, carregamento e estabilidade antes de ampliar o cenário. Não afirmar desempenho sem teste.
- Comparar protótipo web com alternativa nativa apenas se as medições demonstrarem um limite material; manter a versão web jogável e evitar uma migração destrutiva.
- Checkpoint documentado a cada etapa e commits reversíveis. Não trocar o menu aprovado por outro.

## Estado
Plano criado após feedback direto do jogador em 2026-12-07. Não representa implementação concluída. Próximo incremento: estabelecer e testar a fatia vertical de ambiente e pipeline de assets, com comparação visual em gameplay real.
## Additional user priority
Reserve a dedicated audiovisual pass for the studio introduction: current CC0 sound choices feel odd and do not fit the animation. Preserve the visually approved menu. Favor original or licensed sounds selected for fit, restraint and synchronization. Verify on a mobile device. Continue the current model/vehicle work before that pass.
