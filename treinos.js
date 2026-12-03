// =========================================================================
// BANCO DE TREINOS - WOD BOX
// Para adicionar um novo treino, copie um bloco entre { e }, cole no topo
// ou no final da lista e salve o arquivo.
// =========================================================================

const LISTA_WODS = [
  // =======================================================================
  // TREINOS EXTRAÍDOS DO SEU PDF
  // =======================================================================
  {
    id: "mmc-selva",
    nome: "M.M.C (Macho, Murph, Coelho)",
    categorias: ["CrossFit", "FOR TIME", "Treinos em dupla"],
    modalidade: "FOR TIME - 10 Rounds (Duplas)",
    tempo: "Sem Cap definido (10 Rounds)",
    tempoMinutos: 35,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "10 Rounds em Dupla:",
      "200m Run",
      "10 Pull-up",
      "20 Push-up",
      "30 Air Squat",
      "2 Macho Man (cada Macho Man = 3 Power Clean + 3 Front Squat + 3 Shoulder to Overhead)"
    ],
    cargas: "RX: 135/95 lbs | INT: 115/75 lbs | SC: 95/65 lbs",
    observacoes: "CrossFit Selva. Dividam as repetições de forma estratégica para manter o ritmo nos 10 rounds.",
    imagem: "" // Ex: "imagens/mmc.jpg" quando quiser vincular a imagem original
  },
  {
    id: "black-rabbit",
    nome: "Black Rabbit",
    categorias: ["CrossFit", "AMRAP", "Treinos em dupla", "Ginástica"],
    modalidade: "AMRAP 35' / Blocos em Dupla",
    tempo: "35 minutos",
    tempoMinutos: 35,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "Bloco Principal (4 Rounds / AMRAP 35'):",
      "400m Run + Box Jump (Rest 1')",
      "10 Power Snatch + 8 Bar Muscle-Up (Rest 1')",
      "30-24-18: Deadlift + HSPU (Rest 1')",
      "15 Chest to Bar + 30 KBS + 45 Air Squat Sync + 50 Push-up Sync (Rest 1')",
      "45 Air Squat Sync + 30 KBS + 15 Chest to Bar",
      "Duplas AMRAP: 6 Clean & Jerk + 8 Wall Walk + 10 Burpee Face Bar Sync"
    ],
    cargas: "Conforme planilha do dia / RX padrão box",
    observacoes: "CrossFit Selva. Respeite o 1 minuto de descanso entre os blocos para manter intensidade alta.",
    imagem: ""
  },
  {
    id: "macaw-on-fire",
    nome: "Macaw On Fire - WOD Final",
    categorias: ["CrossFit", "FOR TIME", "Treinos em dupla"],
    modalidade: "FOR TIME (Pirâmide em Dupla)",
    tempo: "Time Cap: 15 minutos",
    tempoMinutos: 15,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "50 Wall Ball + Sync Air Squat (2)",
      "40 Chest to Bar / Pull-up",
      "30 Sync Lunge (3)",
      "20 HSPU (mín. 10) + Push-up (e/ou 10 Sync Push-up)",
      "15 Complex Barbell (1 Clean + 2 Front Squats + 1 Jerk) - 5+5+5",
      "20 HSPU (mín. 10) + Push-up (e/ou 10 Sync Push-up)",
      "30 Kettlebell Sync Lunge (3)",
      "40 Chest to Bar / Pull-up",
      "50 Wall Ball + Sync Air Squat (2)"
    ],
    cargas: "Wall Ball: 20/16 lbs (Masc) e 14/10 lbs (Fem) | KTB: 24/20 kg (Masc) e 16/12 kg (Fem) | Barra: 125/95 lbs (Masc) e 85/65 lbs (Fem)",
    observacoes: "Competição Interna Macaw. Atenção aos movimentos sincronizados exigidos na pirâmide.",
    imagem: ""
  },
  {
    id: "sombra-e-escuridao",
    nome: "A Sombra e a Escuridão",
    categorias: ["CrossFit", "FOR TIME", "Cardio"],
    modalidade: "FOR TIME (Chipper de 22 reps)",
    tempo: "Time Cap: 35 minutos",
    tempoMinutos: 35,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "22 Push-ups",
      "22 Air Squats",
      "22 Kettlebell Swings (53/35 lbs)",
      "22 Pull-ups",
      "22 Deadlifts (95/65 lbs)",
      "22 Push Press (95/65 lbs)",
      "22 Handstand Push-ups (HSPU)",
      "22 Hand Release Push-ups",
      "22 Kettlebell Goblet Squats (53/35 lbs)",
      "22 Air Squats",
      "22 Pull-ups",
      "22 Hang Power Cleans (95/65 lbs)",
      "22 Thrusters (95/65 lbs)",
      "22 Chest to Bar",
      "22 Hand Release Push-ups",
      "22 Kettlebell High-Pulls (53/35 lbs)",
      "22 Chest-to-Bar Pull-ups",
      "22 Front Squats (95/65 lbs)",
      "22 Burpees",
      "22 Push-ups"
    ],
    cargas: "Barra: 95/65 lbs | Kettlebell: 53/35 lbs (24/16 kg)",
    observacoes: "Chipper longo de resistência muscular. Quebre as séries desde o início para não falhar nos ombros.",
    imagem: ""
  },
  {
    id: "princesa-isabel",
    nome: "Princesa Isabel (Aulão de Feriado)",
    categorias: ["CrossFit", "FOR TIME", "Treinos em dupla", "Cardio"],
    modalidade: "FOR TIME - 4 Rounds",
    tempo: "Time Cap: 28 minutos",
    tempoMinutos: 28,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "4 Rounds:",
      "400m Run Sincronizado",
      "40 DB Snatch (divide)",
      "20 Push-up Sincronizado",
      "400m Run Sincronizado",
      "40 Wall Ball",
      "20 Strict Pull-up",
      "100 Double Under"
    ],
    cargas: "DB e Wall Ball padrão RX/Scaled do box",
    observacoes: "Coach Coelho - Aulão Consciência Negra. Corrida e Push-up sincronizados.",
    imagem: ""
  },
  {
    id: "dracarys",
    nome: "Dracarys - Rhaenyra Targaryen",
    categorias: ["CrossFit", "FOR TIME", "LPO", "Ginástica"],
    modalidade: "FOR TIME",
    tempo: "Time Cap: 30 minutos",
    tempoMinutos: 30,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "21-15-9 Deadlift",
      "20-20-20 KB Swing Russian",
      "15-15-15 Burpees Over the Bar",
      "15-9-3 Squat Clean",
      "30-30-30 Sit-up",
      "10-10-10 Burpee Pogo Over the Bar",
      "9-6-3 Squat Clean & Jerk",
      "7-7-7 Burpee Bar Muscle-Up (BMU)",
      "5-5-5 Wall Walk"
    ],
    cargas: "RX: 155/115 lbs | INT: 135/95 lbs | SC: 115/75 lbs",
    observacoes: "CrossFit Selva. Excelente treino combinando LPO pesado sob fadiga e ginástica avançada.",
    imagem: ""
  },
  {
    id: "hyrox-50-oficial",
    nome: "HYROX 50% (Padrão Open)",
    categorias: ["HYROX", "AMRAP", "Cardio"],
    modalidade: "Buy-in + AMRAP 30'",
    tempo: "30 minutos (após Buy-in)",
    tempoMinutos: 30,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "BUY-IN: 1.600m de Corrida",
      "Em seguida, AMRAP 30':",
      "1. Corrida 500m",
      "2. SkiErg 500m",
      "3. Corrida 500m",
      "4. Sled Push 25m (152 kg)",
      "5. Corrida 500m",
      "6. Sled Pull 25m (103 kg)",
      "7. Corrida 500m",
      "8. Burpee Broad Jumps 40m",
      "9. Corrida 500m",
      "10. Row (Remo) 500m",
      "11. Corrida 500m",
      "12. Farmer's Carry 100m (2x 24 kg)",
      "13. Corrida 500m",
      "14. Sandbag Lunges 50m (20 kg)",
      "15. Corrida 500m",
      "16. Wall Balls 50 reps"
    ],
    cargas: "Sled Push: 152kg | Sled Pull: 103kg | Farmer: 2x24kg | Sandbag: 20kg",
    observacoes: "Simulado oficial HYROX pela metade (4km de corrida total + 8 estações oficiais).",
    imagem: ""
  },
  {
    id: "hyrox-50-adaptado",
    nome: "HYROX 50% (Versão Box / Adaptado)",
    categorias: ["HYROX", "AMRAP", "Cardio"],
    modalidade: "Buy-in + AMRAP 30'",
    tempo: "30 minutos (após Buy-in)",
    tempoMinutos: 30,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "BUY-IN: 1.600m de Corrida",
      "Em seguida, AMRAP 30':",
      "1. Corrida 500m",
      "2. Remada no Ring Row 25 reps",
      "3. Corrida 500m",
      "4. Burpee Broad Jumps 40m",
      "5. Corrida 500m",
      "6. Row (Remo) 500m",
      "7. Corrida 500m",
      "8. Farmer's Carry 100m",
      "9. Corrida 500m",
      "10. Sandbag Lunges 50m",
      "11. Corrida 500m",
      "12. Wall Balls 50 reps",
      "13. Corrida 500m + 15. Corrida 500m + 16. Wall Balls 50 reps"
    ],
    cargas: "Cargas adaptadas conforme disponibilidade do box",
    observacoes: "Ideal para fazer no box quando não houver trenó (Sled) ou SkiErg disponíveis.",
    imagem: ""
  },
  {
    id: "crime-e-castigo",
    nome: "Crime e Castigo",
    categorias: ["CrossFit", "FOR TIME", "Treinos em dupla"],
    modalidade: "FOR TIME (Duplas)",
    tempo: "Time Cap: 30 minutos",
    tempoMinutos: 30,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "96 Air Squat + 11 Pull-up (cada) + 200m Run Sincronizado",
      "96 Front Squat + 27 Chest to Bar + 200m Run Sincronizado",
      "96 Wall Ball + 11 Pull-up (cada) + 200m Run Sincronizado",
      "96 Front Rack Lunges + 27 Chest to Bar + 200m Run Sincronizado",
      "96 Medball Clean + 11 Bar Muscle-Up (cada) + 200m Run Sincronizado"
    ],
    cargas: "RX: 95/75 lbs | INT: 75/55 lbs | SC: 65/45 lbs",
    observacoes: "CrossFit Selva. Atenção: nas séries de 11 reps (Pull-up e BMU), cada atleta faz as 11 repetições.",
    imagem: ""
  },
  {
    id: "jessie",
    nome: "Jessie",
    categorias: ["CrossFit", "AMRAP", "Ginástica"],
    modalidade: "For Time + Rest 2' + AMRAP",
    tempo: "Estimado: 25 a 30 minutos",
    tempoMinutos: 25,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "PARTE 1 (7-14-21-28):",
      "Shoulder to Overhead",
      "Box Jump",
      "Pogo Burpee Sync",
      "800m Run + 7 Wall Walk HSPU",
      "--- REST 2 MINUTOS ---",
      "PARTE 2 (AMRAP):",
      "7 Toes to Bar + 50 Double Unders",
      "7 Chest to Bar + 50 Single Cross Over",
      "7 Bar Muscle-Up + 100 Single Unders"
    ],
    cargas: "RX: 155/115 lbs | INT: 135/95 lbs | SC: 95/65 lbs",
    observacoes: "CrossFit Selva. Controle o ritmo na escada crescente de 7-14-21-28 para sobrar gás na ginástica final.",
    imagem: ""
  },
  {
    id: "cravo-brigou-com-a-rosa",
    nome: "Cravo Brigou com a Rosa",
    categorias: ["CrossFit", "FOR TIME", "Cardio"],
    modalidade: "FOR TIME - 4 Rounds",
    tempo: "Estimado: 20 a 25 minutos",
    tempoMinutos: 25,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "4 Rounds:",
      "50 Double Unders (DUs)",
      "10 Power Clean",
      "15 Box Jump",
      "40 Lunges",
      "15 Box Jump",
      "10 Power Clean",
      "15 Pogo Burpee Over the Bar"
    ],
    cargas: "Carga moderada para séries rápidas de Power Clean",
    observacoes: "Transições rápidas entre caixa e barra fazem toda a diferença neste WOD.",
    imagem: ""
  },
  {
    id: "paje-hybrido",
    nome: "Pajé Hybrido",
    categorias: ["HYROX", "CrossFit", "AMRAP", "Cardio"],
    modalidade: "AMRAP 45'",
    tempo: "45 minutos",
    tempoMinutos: 45,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "AMRAP 45 minutos:",
      "25 Burpees",
      "200 metros de Corrida",
      "40 Agachamentos (Air Squat)",
      "200 metros de Corrida",
      "30 Push-up Hand Release",
      "200 metros de Corrida",
      "40 Lunges",
      "200 metros de Corrida",
      "50 Sit-ups"
    ],
    cargas: "Peso corporal (Bodyweight)",
    observacoes: "Treino longo de motor aeróbico e resistência mental. Mantenha pace constante nas corridas de 200m.",
    imagem: ""
  },
  {
    id: "dupla-amrap-30-selva",
    nome: "Dupla AMRAP 30' (Squat Snatch & OHS)",
    categorias: ["CrossFit", "AMRAP", "Treinos em dupla", "LPO"],
    modalidade: "AMRAP 30' em Dupla",
    tempo: "Time Cap: 30 minutos",
    tempoMinutos: 30,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "200m Run Syncro",
      "12 Chest to Bar / 24 Pull-up",
      "10 Squat Snatch",
      "12 Chest to Bar / 24 Pull-up",
      "100 Double Under / 200 Single Under",
      "12 Chest to Bar / 24 Pull-up",
      "10 Overhead Squat (OHS)",
      "12 Chest to Bar / 24 Pull-up"
    ],
    cargas: "RX: 115/75 lbs",
    observacoes: "CrossFit Selva. Corrida em dupla; dividam os demais movimentos como quiserem.",
    imagem: ""
  },
  {
    id: "eu-quero-doce-eu-quero-bala",
    nome: "Eu Quero Doce, Eu Quero Bala",
    categorias: ["CrossFit", "EMOM", "Treinos em dupla"],
    modalidade: "5 Rounds (A cada 4 minutos + 1' Rest)",
    tempo: "25 minutos totais (5 blocos de 4' + 1' rest)",
    tempoMinutos: 25,
    modoTimerPadrao: "EMOM",
    exercicios: [
      "5 Rounds - A cada 4 minutos realizar:",
      "Atleta A: 30 Wall Ball + 8 Devil Clusters",
      "Atleta B: 200m Run + 7 BMU/RMU (ou 14 Pull-up)",
      "No tempo restante dos 4 minutos:",
      "Rounds 1, 3 e 5: MAX Burpee Box Jump Over",
      "Rounds 2 e 4: MAX Box Jump Over",
      "REST: 1 minuto entre rounds"
    ],
    cargas: "Wall Ball e Dumbbells padrão RX/Scaled",
    observacoes: "Selva CrossFit - WOD for Pairs. Acelerem o buy-in para sobrar tempo de pontuar na caixa.",
    imagem: ""
  },
  {
    id: "need-for-speed",
    nome: "Need For Speed",
    categorias: ["CrossFit", "AMRAP", "Treinos em dupla"],
    modalidade: "AMRAP 27' (Com corrida a cada 3')",
    tempo: "27 minutos",
    tempoMinutos: 27,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "AMRAP 27' (Individual ou Dupla):",
      "30 Wall Balls",
      "15 Chest to Bar",
      "10 Ground to Overheads (155/105 lbs)",
      "15 Burpee Over the Bar",
      "30 Double Unders",
      "⚠️ ATENÇÃO: A cada 3 minutos (0', 3', 6', 9'...), parar tudo e correr 200m!"
    ],
    cargas: "Ground to Overhead: 155/105 lbs",
    observacoes: "CrossFit Selva. Disciplina é o que te faz mais rápido. Fique de olho no relógio a cada 3 minutos.",
    imagem: ""
  },
  {
    id: "chora-nao-pitoco",
    nome: "Chora Não Pitoco",
    categorias: ["CrossFit", "AMRAP", "Treinos em dupla", "LPO"],
    modalidade: "2 Rounds (3 Blocos AMRAP 4' + 1' Rest)",
    tempo: "30 minutos (2 voltas nos 3 blocos)",
    tempoMinutos: 30,
    modoTimerPadrao: "AMRAP",
    exercicios: [
      "2 ROUNDS COMPLETOS DE:",
      "BLOCO 1 (AMRAP 4'): 20 Hang Snatch + 20 Kipping Pull-up + 100 DU + 100m Run Sync (Obs: Máx Pull-up no tempo livre) -> Descanso 1'",
      "BLOCO 2 (AMRAP 4'): 16 Power Snatch + 16 Kipping C2B + 16 Burpee Over Bar + 100m Run Sync (Obs: Máx Push-up Sync) -> Descanso 1'",
      "BLOCO 3 (AMRAP 4'): 12 Squat Snatch + 12 BMU + 100 Crossover DU + 100m Run Sync (Obs: Máx Air Squat Sync) -> Descanso 1'"
    ],
    cargas: "RX: 115/75 lbs | INT: 95/65 lbs | SC: 75/55 lbs",
    observacoes: "CrossFit Selva. Excelente treino progressivo de Snatch (Hang -> Power -> Squat).",
    imagem: ""
  },
  {
    id: "os-eliminados",
    nome: "Os Eliminados",
    categorias: ["CrossFit", "FOR TIME", "Treinos em dupla", "LPO", "Ginástica", "Cardio"],
    modalidade: "FOR TIME - 6 Rounds (Dupla)",
    tempo: "Time Cap: 40 minutos",
    tempoMinutos: 40,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "6 Rounds em Dupla:",
      "15/12 Cal Row (Remo)",
      "8 Power Snatch (135/95 lbs)",
      "10 Toes to Bar",
      "8 Synchro Burpee Over Bar",
      "12 Box Jump Overs",
      "8 Shoulder to Overhead (135/95 lbs)",
      "400m Run em Dupla"
    ],
    cargas: "135/95 lbs",
    observacoes: "CrossFit Selva. Dividam as reps como quiserem, exceto Burpees e Corrida que são sincronizados.",
    imagem: ""
  },

  // =======================================================================
  // NOVOS TREINOS: FORÇA, TÉCNICA DE LPO E FORTALECIMENTO DE LOMBAR
  // =======================================================================
  {
    id: "lombar-blindada-core",
    nome: "Lombar Blindada & Cadeia Posterior",
    categorias: ["Lombar", "Força"],
    modalidade: "Acessório Estrutural (3 a 4 Séries)",
    tempo: "20 a 25 minutos",
    tempoMinutos: 25,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "Realizar 4 Séries com controle total (sem pressa):",
      "1. Good Morning com Barra ou PVC: 12 reps (foco em empurrar o quadril para trás e manter coluna neutra)",
      "2. Bird-Dog (Perdigueiro) com pausa de 3s no topo: 10 reps cada lado",
      "3. Sorenson Hold (Isometria de extensão lombar no GHD ou banco): 30 a 45 segundos",
      "4. Superman Hold + Remada escapular no solo: 15 reps",
      "5. Farmer's Carry unilateral (mala pesada de um lado só): 30m cada braço (ativa quadrado lombar)"
    ],
    cargas: "Carga leve a moderada (prioridade 100% na postura e estabilidade)",
    observacoes: "Ideal para fazer antes ou depois do WOD para prevenir dores lombares em Deadlifts, Cleans e Wall Balls.",
    imagem: ""
  },
  {
    id: "emom-lombar-estabilidade",
    nome: "EMOM 16' - Estabilidade Lombar e Antirrotação",
    categorias: ["Lombar", "EMOM", "Força"],
    modalidade: "EMOM 16 minutos (4 Rounds)",
    tempo: "16 minutos",
    tempoMinutos: 16,
    modoTimerPadrao: "EMOM",
    exercicios: [
      "Minuto 1: 10 Romanian Deadlift (RDL) com Halteres ou Kettlebell (descida lenta em 3 segundos)",
      "Minuto 2: 35s Prancha Lateral (lado direito) + 10s transição",
      "Minuto 3: 35s Prancha Lateral (lado esquerdo) + 10s transição",
      "Minuto 4: 12 Dead Bug (Inseto Morto) lento pressionando a lombar contra o chão"
    ],
    cargas: "Halteres/KB moderados (ex: 2x 16kg a 2x 24kg)",
    observacoes: "O RDL fortalece isquiotibiais e eretores da espinha, enquanto pranchas laterais e Dead Bug protegem os discos lombares.",
    imagem: ""
  },
  {
    id: "tecnica-lpo-snatch",
    nome: "Clínica Técnica LPO: Complex de Snatch",
    categorias: ["LPO", "Força", "EMOM"],
    modalidade: "EMOM 14' (Técnica e Precisão)",
    tempo: "14 minutos",
    tempoMinutos: 14,
    modoTimerPadrao: "EMOM",
    exercicios: [
      "A cada 2 minutos por 14 minutos (7 séries), realizar o Complex sem soltar a barra:",
      "1 Snatch Deadlift (pausa de 2s no joelho)",
      "1 Hang Power Snatch (acima do joelho)",
      "1 Squat Snatch",
      "1 Overhead Squat (com pausa de 2s embaixo)"
    ],
    cargas: "55% a 70% do 1RM de Snatch",
    observacoes: "Foco total na trajetória da barra rente ao corpo, ativação de dorsais e recepção firme no agachamento.",
    imagem: ""
  },
  {
    id: "tecnica-lpo-clean-jerk",
    nome: "Clínica Técnica LPO: Clean & Split Jerk",
    categorias: ["LPO", "Força", "EMOM"],
    modalidade: "EMOM 15' (Técnica e Velocidade)",
    tempo: "15 minutos",
    tempoMinutos: 15,
    modoTimerPadrao: "EMOM",
    exercicios: [
      "Minutos 1 a 5 (a cada 1'): 2 Tall Cleans + 1 Front Squat (carga leve - foco em velocidade de cotovelos)",
      "Minutos 6 a 10 (a cada 1'): 1 Power Clean + 1 Hang Squat Clean + 1 Push Press",
      "Minutos 11 a 15 (a cada 1'): 1 Squat Clean + 2 Split Jerks (pausa de 2s na recepção do Split)"
    ],
    cargas: "Bloco 1: 40-50% | Bloco 2: 60-65% | Bloco 3: 70-75% do 1RM",
    observacoes: "Excelente progressão pedagógica para corrigir recepção de Clean e base do Split Jerk.",
    imagem: ""
  },
  {
    id: "forca-bruta-agachamento-terra",
    nome: "Força Pura: Back Squat & Deadlift Pesado",
    categorias: ["Força", "Lombar"],
    modalidade: "Força Clássica (5x5 + 4x4)",
    tempo: "30 minutos",
    tempoMinutos: 30,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "PARTE A - Back Squat (Agachamento Livre):",
      "5 séries de 5 repetições @ 75% a 82% do 1RM (Descanso de 2' entre séries)",
      "---",
      "PARTE B - Deadlift (Levantamento Terra):",
      "4 séries de 4 repetições @ 80% a 85% do 1RM (Descanso de 2'30\" entre séries)",
      "---",
      "PARTE C - Finisher Lombar/Abdômen (3 Rounds):",
      "15 Hip Thrust (Elevação Pélvica) + 20s Hollow Hold (Canoinha)"
    ],
    cargas: "Progressiva até 82-85% do 1RM mantendo coluna 100% alinhada",
    observacoes: "Ative o bracing abdominal antes de tirar a barra do rack ou do chão. Nunca arredonde a lombar.",
    imagem: ""
  },
  {
    id: "forca-upper-body-empurrar-puxar",
    nome: "Força Upper Body: Strict Press & Remada",
    categorias: ["Força", "Ginástica"],
    modalidade: "Super-Séries de Força (4 Rounds)",
    tempo: "25 minutos",
    tempoMinutos: 25,
    modoTimerPadrao: "FORTIME",
    exercicios: [
      "4 Super-Séries (descanso de 90s após completar cada bloco):",
      "1A. Strict Press (Desenvolvimento Militar com Barra): 6 reps pesadas",
      "1B. Strict Pull-up (Barra Fixa Estrita, com peso se possível): 6 a 8 reps",
      "2A. Pendlay Row (Remada Curvada partindo do chão): 8 reps (foco em estabilizar lombar)",
      "2B. Dips na Paralela ou Argola: 8 a 10 reps"
    ],
    cargas: "Carga desafiadora para completar as repetições com técnica estrita",
    observacoes: "Fortalece ombros e dorsais para melhorar desempenho em HSPU, Pull-ups e estabilidade no Overhead.",
    imagem: ""
  }
];
