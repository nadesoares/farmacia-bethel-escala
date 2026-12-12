# Escalas da Farmácia Bethel — Loja 1

A partir de dezembro de 2026, a geração segue as regras abaixo. Escalas salvas continuam como estão até que o administrador edite ou gere o mês novamente. Meses anteriores a dezembro de 2026 são históricos.

## 1. Equipe do mês

- Somente os balconistas ativos selecionados participam da escala 5x2. Cada semana de segunda a domingo tem cinco jornadas de oito horas e duas folgas em condições normais.
- O cargo Administrador identifica o trabalho dos proprietários na escala. O acesso administrativo ao sistema continua independente desse cargo.
- O cadastro mantém a escolha de sexo e aceita cadastros antigos pendentes sem inferir pelo nome.
- O plantonista é opcional. Quando houver plantonista disponível selecionado para o mês, a geração o inclui somente no intermediário de sexta a domingo com menos de três balconistas em serviço. Ajustes e retiradas manuais valem por data. A falta de cadastro de plantonista, por si só, não dispara aviso.

## 2. Turnos dos balconistas

| Turno | Horários | Intervalo |
| --- | --- | --- |
| Abertura | 07h–16h | 11h–12h |
| Intermediário | 08h–12h e 16h–20h | 12h–16h |
| Fechamento | 13h–22h | 18h–19h |

Nos dias em que trabalha, Djane fica no fechamento de segunda a quinta. Na sexta, fica na abertura ou no intermediário. O gerador não bloqueia a transição de quinta para sexta por descanso inferior a 11h. Essa preferência operacional requer conferência trabalhista.

A distribuição automática de dois, três e quatro balconistas segue, respectivamente, 1/0/1, 1/1/1 e 2/0/2, na ordem abertura, intermediário e fechamento. Com apenas um, o padrão é fechamento, ressalvada a sexta de Djane. As escolhas manuais dos turnos dos balconistas são preservadas.

## 3. Intermediário e cobertura dos proprietários

Todos os funcionários fora do 5x2 (administradores e plantonistas) ficam no 2º turno, junto ao balconista do intermediário quando houver. Cada pessoa mantém seus próprios períodos, pausas e horas. A regra vale para geração, edição, cópia e arraste, inclusive em trocas. Escalas já salvas são agrupadas na exibição sem precisar gerar o mês novamente.

- José Rodrigues trabalha das 07h às 10h e das 15h às 18h.
- Lindalva trabalha das 10h às 13h e das 18h às 22h.
- Ambos entram diariamente quando selecionados e disponíveis, inclusive com intermediário. O gerador pode estender um período adjacente para cobrir uma lacuna, alternando a prioridade entre eles.
- As horas dos proprietários aparecem nos resumos. Eles ficam fora do rodízio, das duas folgas obrigatórias e dos alertas de domingos, sexto dia e 42 horas. Seus horários contam para a cobertura.

## 4. Folgas e rodízio

- Para três ou quatro balconistas, a folga principal avança de segunda para terça, quarta, sexta e volta à segunda, com ajustes por disponibilidade. O ciclo continua entre meses e anos.
- Os domingos alternam. A geração automática não combina folga no domingo com folga na segunda imediatamente seguinte. Quando uma das datas está em outro mês, considera a escala já salva desse mês. O Admin pode marcar e salvar as duas folgas consecutivas manualmente. Cada data conta na sua própria semana de segunda a domingo. Gerar o mês novamente reaplica as regras automáticas.
- Quem trabalha no domingo recebe uma segunda folga distribuída entre os dias permitidos. O sábado é uma alternativa para equilibrar o efetivo e revezar a folga de fim de semana entre todos. A quinta fica reservada ao trabalho regular.

## 5. Exceções

- No aniversário, a folga ocupa uma das duas folgas da semana, inclusive na quinta ou no sábado. Se já for folga, o número de folgas permanece igual. Na segunda após domingo de folga prevalece a regra de evitar essa sequência.
- Em feriado de segunda sem ninguém de folga, a geração pode transferir uma folga elegível para essa data.
- As folgas aparecem em verde riscado no turno previsto. As férias incluem início e fim e aparecem em vermelho riscado no segundo turno. Os dois tipos de ausência ficam fora da cobertura.

## 6. Avisos Informativos (Admin)
- **Aviso A — Domingos Consecutivos**: avisa já no 2º domingo seguido (cruzando meses) e informa quando excede o limite individual (`F` / pendente: domingos alternados; `M`: pelo menos 1 folga a cada 3 domingos).
- **Aviso B — Menos de 2 Folgas na Semana**: conta apenas folgas explicitamente registradas (diferenciando dia trabalhado, folga explícita, férias, dia gerado sem atribuição e parte da semana ainda não gerada).
- **Aviso C — Mais de 42h na Semana**: soma em minutos descontando intervalos; `42h00` não avisa, `42h01+` dispara aviso (somente para balconistas).
- **Anti-duplicidade por Data (Bloqueante)**: cada funcionário só pode aparecer 1 vez por data (considerando Abertura, Intermediário, Fechamento, folga e férias), validado tanto no arrastar e soltar quanto no modal de edição do dia.
- **Aviso de 6º Dia de Trabalho (Informativo)**: avisa se um fixo ficar escalado em 6 ou 7 datas distintas de trabalho na semana Segunda–Domingo (mesmo com carga <= 40h), permitindo salvar e retirando o aviso ao voltar para 5 dias.
- **Preservação de Turnos Manuais**: a distribuição padrão vale na geração automática; ajustes manuais de turnos dos fixos são preservados ao salvar, reabrir e recarregar (o recálculo automático do plantonista altera apenas o próprio plantonista).


## 7. Aba Detalhado, Horários Livres e Cobertura da Farmácia
- **Aba Detalhado (semanal)**: exibe uma semana por vez (Domingo a Sábado no Admin e no Público, mantendo o cálculo semanal 5x2 de Segunda a Domingo no rodapé ("Resumo da escala · Seg DD/MM a Dom DD/MM") e nos avisos) com nomes, horários e intervalos visíveis diretamente dentro de cada dia, destaque discreto em Hoje e suporte à virada de mês e ano.
- **Horários Livres com Precisão de Minutos**: cada colaborador aceita modo Contínuo (entrada, intervalo, retorno, saída) ou 2 Períodos (turno quebrado), permitindo períodos consecutivos (ex.: 13:00 → 13:00 sem sobreposição nem lacuna) e bloqueando sobreposições ou ordem inválida.
- **Cobertura da Farmácia (Admin)**: valida cobertura minuto a minuto durante o expediente (padrão 07:00 às 22:00 ou horário específico da data), contando balconistas, administradores e plantonistas ativos, descontando intervalos, lacunas de turno quebrado, folgas e férias. Exibe prévia antes de salvar e aviso no próprio dia da aba Detalhado (somente Admin, permitindo salvar).

- **Resumo Mensal e Resumo da Semana (Admin)**: o rodapé do Calendário exibe dias trabalhados, folgas explícitas e selo de Férias por pessoa; o rodapé do Detalhado exibe horas líquidas, folgas da semana (omitindo folgas zeradas dos administradores e plantonistas), selo de Férias, indicador de Semana incompleta para totais parciais, destaque por toque no colaborador e detalhe das horas com limite de aviso de **42h** para balconistas (42h00 normal; 42h01 destaca em vermelho e informa o excedente, preservando a geração padrão de 5×8h = 40h).
