# Escalas da Farmácia Bethel — Loja 1 (L1)

Regras aprovadas em 13/12/2026. Escalas existentes são preservadas. Este documento rege a página de produção (index.html) da L1; a L2 é independente.

1. Semana de domingo a sábado em calendário, resumo e avisos, inclusive nas viradas de mês/ano.
2. Domingos e feriados destacados em vermelho; sábado normal. A modalidade e os períodos reais são independentes do destaque visual.
3. Turmas configuráveis, uma pessoa e duas pessoas. Padrão: Djane e Lilian/Maurício.
4. Alternância de domingos determinada pelo espelho de dezembro/2026; mudanças de turma valem para a semana iniciada no domingo.
5. Sábados: todos trabalham na geração automática.
6. Se uma pessoa folgar no domingo, uma poderá folgar na quinta; se duas folgarem, ninguém folga na quinta.
7. Exatamente duas folgas semanais e no máximo uma pessoa de folga por dia de segunda a sábado. Alterações manuais continuam permitidas.
8. Domingo automático dos fixos: abertura de 07h a 18h (10h líquidas). Um funcionário: intervalo 12h–13h. Dois: 11h–12h e 12h–13h.
9. Segunda a sábado: jornada normal de 8h líquidas. Sem compensação de 9h durante a semana.
10. Avisos informativos: abaixo de 40h ou acima de 42h; menos ou mais de duas folgas. Semana incompleta: totais parciais, sem falta prematura. Excesso já comprovado pode ser sinalizado. Férias são afastamentos. Horários reais prevalecem na soma.
11. Evitar folga domingo e segunda consecutivamente na geração; permitir escolha manual.
12. Três fixos trabalhando: um na abertura e dois no fechamento, com intervalos 17h–18h e 18h–19h.
13. Rodízio contínuo da abertura de sábado (ciclo de três), ancorado no espelho.
14. Modalidades de abertura/fechamento: Normal (8h, intervalo 1h), Fim de Semana (10h, intervalo 1h), Folga (0h). Abertura Fim de Semana 07h–18h, fechamento 11h–22h com intervalo 16h–17h; em dupla no fechamento, 15h–16h e 16h–17h. Horários quebrados e personalizados fora do 5x2 são preservados.

## Espelho imutável

Os 31 dias reais de dezembro/2026 ficam armazenados separadamente em variável protegida da Vercel, sem copiar escalas pessoais para o repositório público. A restauração de dezembro reproduz a referência integral (inclusive períodos, intervalos e ordem dos nomes). A Djane do dia 6 já constava na nuvem na modalidade Fim de Semana. Não recalcular dados históricos para impor as regras futuras. O botão Gerar Escala em outros meses preenche somente os dias sem escala, mantendo datas já gravadas. As regras novas prevalecem nas gerações; a referência de dezembro prevalece sobre conflitos nesse mês.

## Regras operacionais preservadas

- Proprietários e plantonistas permanecem no intermediário, fora da contagem 5x2. José Rodrigues e Lindalva mantêm os períodos do espelho; não estender automaticamente suas jornadas.
- Plantonista opcional, somente no intermediário nos dias de sexta a domingo com menos de três fixos em serviço, respeitando as escolhas manuais. Férias continuam na linha do meio como afastamento.
- Alterações manuais, períodos livres, prevenção de duplicidade, verificação de cobertura, aviso de sexto dia e aviso de domingos consecutivos permanecem disponíveis.
- A geração automática deste espelho exige três fixos selecionados. Outros efetivos podem ser organizados manualmente, para não gerar regras incompatíveis com o modelo de uma turma de um e outra de dois.
- O calendário não garante regularidade trabalhista: intervalos entre expedientes e regime de compensação precisam ser verificados à parte. Horários existentes não são corrigidos automaticamente.
