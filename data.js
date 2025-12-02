// Dados completos dos cursos da Etec Professor Edson Galvão

const coursesData = [
    {
        id: 'nutricao',
        title: 'Técnico em Nutrição e Dietética',
        shortTitle: 'Nutrição e Dietética',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'disponivel',
        description: 'O Curso Técnico em Nutrição e Dietética prepara profissionais para atuar em todas as etapas do cuidado nutricional, desde o planejamento de cardápios até a educação alimentar de pacientes e comunidades.',
        heroImage: '../images/nutrifoto.jpg',
        practicalActivities: [
            { title: 'Planejamento de Cardápios', description: 'Elabore cardápios equilibrados para diferentes públicos: escolas, hospitais, empresas e clínicas.' },
            { title: 'Análise Nutricional', description: 'Realize cálculos nutricionais e avalie o valor energético e nutritivo dos alimentos.' },
            { title: 'Técnicas Dietéticas', description: 'Aprenda métodos de preparo que preservam os nutrientes e garantem segurança alimentar.' },
            { title: 'Gestão de UANs', description: 'Gerencie Unidades de Alimentação e Nutrição com controle de qualidade e boas práticas.' },
            { title: 'Educação Alimentar', description: 'Desenvolva ações educativas para promover hábitos alimentares saudáveis.' },
            { title: 'Dietoterapia', description: 'Auxilie no tratamento nutricional de diversas patologias sob supervisão do nutricionista.' }
        ],
        laboratories: [
            { title: 'Lab. Técnica Dietética', description: 'Cozinha experimental equipada para preparo e análise de alimentos.', image: 'https://images.unsplash.com/photo-1683248895835-f6a351e8e1ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Bromatologia', description: 'Equipamentos para análise físico-química e microbiológica de alimentos.', image: 'https://images.unsplash.com/photo-1614934273187-c83f8780fad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Restaurante Escola', description: 'Ambiente real para gestão e produção de refeições em larga escala.', image: 'https://images.unsplash.com/photo-1683248895835-f6a351e8e1ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Hospitais e Clínicas', description: 'Auxílio em dietoterapia e nutrição clínica' },
            { title: 'Escolas', description: 'Planejamento e gestão de merenda escolar' },
            { title: 'Empresas', description: 'Gestão de refeitórios corporativos' },
            { title: 'Indústrias', description: 'Controle de qualidade alimentar' }
        ],
        amsInfo: {
            title: 'Continue seus estudos com o AMS',
            description: 'Após concluir o curso técnico, você pode ingressar diretamente na Fatec através do programa AMS, sem vestibular!',
            fatecCourses: ['Tecnologia em Alimentos', 'Gestão de Serviços de Saúde', 'Gastronomia']
        }
    },
    {
        id: 'quimica',
        title: 'Técnico em Química',
        shortTitle: 'Química',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'disponivel',
        description: 'O Curso Técnico em Química forma profissionais capacitados para realizar análises químicas, controlar processos industriais e atuar no desenvolvimento de produtos.',
        heroImage: '../images/quimica.jpg',
        practicalActivities: [
            { title: 'Análises Químicas', description: 'Realize análises qualitativas e quantitativas de amostras diversas usando técnicas modernas.' },
            { title: 'Controle de Qualidade', description: 'Desenvolva habilidades em controle de qualidade de produtos químicos e industriais.' },
            { title: 'Processos Industriais', description: 'Compreenda e monitore processos químicos em indústrias de diversos setores.' },
            { title: 'Análises Instrumentais', description: 'Opere equipamentos de análise como cromatógrafos, espectrômetros e tituladores.' },
            { title: 'Segurança Laboratorial', description: 'Aplique normas de segurança e boas práticas em ambientes laboratoriais.' },
            { title: 'Desenvolvimento de Produtos', description: 'Participe do desenvolvimento e otimização de produtos químicos.' }
        ],
        laboratories: [
            { title: 'Lab. Química Analítica', description: 'Equipamentos modernos para análises químicas de alta precisão.', image: 'https://images.unsplash.com/photo-1582273953509-3972288b909e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Química Orgânica', description: 'Estrutura completa para síntese e análise de compostos orgânicos.', image: 'https://images.unsplash.com/photo-1614934273187-c83f8780fad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Instrumental', description: 'Equipamentos de ponta para análises instrumentais avançadas.', image: 'https://images.unsplash.com/photo-1582273953509-3972288b909e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Indústrias Químicas', description: 'Produção e controle de processos químicos' },
            { title: 'Laboratórios', description: 'Análises químicas e controle de qualidade' },
            { title: 'Indústria Farmacêutica', description: 'Produção e análise de medicamentos' },
            { title: 'Tratamento de Água', description: 'Análise e controle de qualidade da água' }
        ],
        amsInfo: {
            title: 'Continue seus estudos com o AMS',
            description: 'Após concluir o curso técnico, você pode ingressar diretamente na Fatec através do programa AMS, sem vestibular!',
            fatecCourses: ['Tecnologia em Processos Químicos', 'Tecnologia Ambiental', 'Produção Industrial']
        }
    },
    {
        id: 'agronegocio',
        title: 'Técnico em Agronegócio',
        shortTitle: 'Agronegócio',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'disponivel',
        description: 'O Curso Técnico em Agronegócio prepara profissionais para atuar na gestão de empresas rurais, comercialização de produtos agropecuários e desenvolvimento de projetos sustentáveis.',
        heroImage: 'https://images.unsplash.com/photo-1744726010540-bf318d4a691f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        practicalActivities: [
            { title: 'Gestão Rural', description: 'Administre propriedades rurais com foco em eficiência e rentabilidade.' },
            { title: 'Comercialização', description: 'Desenvolva estratégias de marketing e vendas para produtos agropecuários.' },
            { title: 'Sustentabilidade', description: 'Implemente práticas sustentáveis e gestão ambiental no agronegócio.' },
            { title: 'Análise Econômica', description: 'Realize análises de viabilidade econômica de projetos agropecuários.' },
            { title: 'Cooperativismo', description: 'Compreenda e participe de organizações cooperativas do setor rural.' },
            { title: 'Tecnologias Agrícolas', description: 'Utilize tecnologias modernas para otimizar a produção agropecuária.' }
        ],
        laboratories: [
            { title: 'Área de Produção', description: 'Espaço para práticas agrícolas e manejo de culturas.', image: 'https://images.unsplash.com/photo-1744726010540-bf318d4a691f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Gestão', description: 'Softwares e ferramentas para administração rural e análise econômica.', image: 'https://images.unsplash.com/photo-1550660473-aed955e2e2a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Solos', description: 'Análise e classificação de solos para produção agrícola.', image: 'https://images.unsplash.com/photo-1592079927431-3f8ced0dacc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Empresas Rurais', description: 'Gestão e administração de propriedades' },
            { title: 'Cooperativas', description: 'Organização e gestão cooperativista' },
            { title: 'Consultorias', description: 'Assessoria em agronegócio' },
            { title: 'Comercialização', description: 'Vendas e marketing agrícola' }
        ],
        amsInfo: {
            title: 'Continue seus estudos com o AMS',
            description: 'Após concluir o curso técnico, você pode ingressar diretamente na Fatec através do programa AMS, sem vestibular!',
            fatecCourses: ['Tecnologia em Agronegócio', 'Gestão Empresarial', 'Gestão Comercial']
        }
    },
    {
        id: 'ads',
        title: 'Técnico em Análise e Desenvolvimento de Sistemas',
        shortTitle: 'ADS',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'disponivel',
        description: 'O Curso Técnico em Análise e Desenvolvimento de Sistemas forma profissionais capazes de desenvolver software, criar aplicações web e mobile, gerenciar bancos de dados e atuar em projetos de TI.',
        heroImage: '../images/infofoto.jpg',
        practicalActivities: [
            { title: 'Programação', description: 'Desenvolva aplicações usando diversas linguagens como Java, Python, JavaScript e C#.' },
            { title: 'Desenvolvimento Web', description: 'Crie sites e sistemas web responsivos e modernos.' },
            { title: 'Banco de Dados', description: 'Projete, implemente e gerencie bancos de dados relacionais e não relacionais.' },
            { title: 'Aplicativos Mobile', description: 'Desenvolva aplicativos para Android e iOS.' },
            { title: 'Metodologias Ágeis', description: 'Aplique Scrum, Kanban e outras metodologias em projetos reais.' },
            { title: 'Análise de Sistemas', description: 'Levante requisitos, modele sistemas e crie documentação técnica.' }
        ],
        laboratories: [
            { title: 'Lab. Desenvolvimento', description: 'Computadores de última geração com IDEs e ferramentas profissionais.', image: 'https://images.unsplash.com/photo-1684488624316-774ea1824d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Redes e Infraestrutura', description: 'Servidores e equipamentos para práticas de redes e infraestrutura.', image: 'https://images.unsplash.com/photo-1684488624316-774ea1824d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Mobile', description: 'Equipamentos para desenvolvimento e testes de aplicativos mobile.', image: 'https://images.unsplash.com/photo-1684488624316-774ea1824d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Desenvolvimento de Software', description: 'Programação de sistemas e aplicações' },
            { title: 'Desenvolvimento Web', description: 'Criação de sites e plataformas online' },
            { title: 'Apps Mobile', description: 'Desenvolvimento para Android e iOS' },
            { title: 'Infraestrutura de TI', description: 'Gestão de servidores e redes' }
        ],
        amsInfo: {
            title: 'Continue seus estudos com o AMS',
            description: 'Após concluir o curso técnico, você pode ingressar diretamente na Fatec através do programa AMS, sem vestibular!',
            fatecCourses: ['Análise e Desenvolvimento de Sistemas', 'Gestão da Tecnologia da Informação', 'Segurança da Informação']
        }
    },
    {
        id: 'zootecnia',
        title: 'Técnico em Zootecnia',
        shortTitle: 'Zootecnia',
        duration: '1 ano e meio ( Não integrado ao Ensino Médio)',
        amsStatus: 'nao-possui',
        description: 'O Curso Técnico em Zootecnia forma profissionais especializados na criação, manejo e produção animal. Você aprenderá sobre nutrição animal, reprodução, melhoramento genético, sanidade e bem-estar animal.',
        heroImage: '../images/zootecnia.jpg',
        practicalActivities: [
            { title: 'Manejo Animal', description: 'Aprenda técnicas de manejo adequado para diferentes espécies de produção.' },
            { title: 'Nutrição Animal', description: 'Formule e gerencie dietas balanceadas para otimizar a produção.' },
            { title: 'Reprodução', description: 'Aplique técnicas de reprodução e melhoramento genético animal.' },
            { title: 'Sanidade Animal', description: 'Implemente programas de prevenção e controle de doenças.' },
            { title: 'Bem-Estar Animal', description: 'Garanta condições adequadas de criação respeitando o bem-estar.' },
            { title: 'Gestão da Produção', description: 'Administre sistemas de produção animal com eficiência econômica.' }
        ],
        laboratories: [
            { title: 'Área de Manejo', description: 'Instalações para práticas de manejo com diferentes espécies animais.', image: 'https://images.unsplash.com/photo-1643213641079-1e60ef170910?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Nutrição Animal', description: 'Equipamentos para análise de alimentos e formulação de rações.', image: 'https://images.unsplash.com/photo-1614934273187-c83f8780fad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Reprodução', description: 'Infraestrutura para práticas de reprodução assistida.', image: 'https://images.unsplash.com/photo-1614934273187-c83f8780fad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Pecuária', description: 'Gestão de criações bovinas, suínas e ovinas' },
            { title: 'Avicultura', description: 'Produção de aves para corte e postura' },
            { title: 'Aquicultura', description: 'Criação de peixes e animais aquáticos' },
            { title: 'Empresas Agropecuárias', description: 'Gestão técnica e consultoria' }
        ]
    },
    {
        id: 'agropecuaria',
        title: 'Técnico em Agropecuária',
        shortTitle: 'Agropecuária',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'disponivel',
        description: 'O Curso Técnico em Agropecuária forma profissionais versáteis capazes de atuar tanto na agricultura quanto na pecuária. Você aprenderá sobre cultivo de plantas, criação de animais e gestão rural.',
        heroImage: '../images/agropecuaria.jpg',
        practicalActivities: [
            { title: 'Cultivo de Plantas', description: 'Produza culturas agrícolas utilizando técnicas modernas e sustentáveis.' },
            { title: 'Criação Animal', description: 'Gerencie criações animais com foco em produtividade e bem-estar.' },
            { title: 'Mecanização Agrícola', description: 'Opere e mantenha máquinas e implementos agrícolas.' },
            { title: 'Manejo de Solo', description: 'Conserve e melhore a qualidade do solo para produção sustentável.' },
            { title: 'Irrigação', description: 'Implemente e gerencie sistemas de irrigação eficientes.' },
            { title: 'Gestão Rural', description: 'Administre propriedades rurais com visão empreendedora.' }
        ],
        laboratories: [
            { title: 'Área Agrícola', description: 'Espaço para cultivo e práticas agrícolas diversas.', image: 'https://images.unsplash.com/photo-1592079927431-3f8ced0dacc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Área de Máquinas', description: 'Tratores e implementos para práticas de mecanização.', image: 'https://images.unsplash.com/photo-1744726010540-bf318d4a691f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Sistema de Irrigação', description: 'Equipamentos para práticas de irrigação e fertirrigação.', image: 'https://images.unsplash.com/photo-1592079927431-3f8ced0dacc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Agricultura', description: 'Cultivo e manejo de culturas agrícolas' },
            { title: 'Pecuária', description: 'Criação e manejo de animais de produção' },
            { title: 'Mecanização', description: 'Operação de máquinas agrícolas' },
            { title: 'Agricultura Sustentável', description: 'Práticas orgânicas e sustentáveis' }
        ]
    },
    {
        id: 'meio-ambiente',
        title: 'Técnico em Meio Ambiente',
        shortTitle: 'Meio Ambiente',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'disponivel',
        description: 'O Curso Técnico em Meio Ambiente forma profissionais comprometidos com a preservação ambiental e o desenvolvimento sustentável. Você aprenderá sobre gestão ambiental, licenciamento e educação ambiental.',
        heroImage: 'https://images.unsplash.com/photo-1622254936966-4a3c4def576f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        practicalActivities: [
            { title: 'Gestão Ambiental', description: 'Desenvolva e implemente sistemas de gestão ambiental em organizações.' },
            { title: 'Licenciamento Ambiental', description: 'Elabore documentação técnica para processos de licenciamento.' },
            { title: 'Educação Ambiental', description: 'Crie e execute projetos de conscientização ambiental.' },
            { title: 'Tratamento de Resíduos', description: 'Gerencie programas de coleta seletiva e tratamento de resíduos.' },
            { title: 'Monitoramento Ambiental', description: 'Realize análises e monitoramento de indicadores ambientais.' },
            { title: 'Recuperação de Áreas', description: 'Elabore projetos de recuperação de áreas degradadas.' }
        ],
        laboratories: [
            { title: 'Lab. Análises Ambientais', description: 'Equipamentos para análise de água, solo e ar.', image: 'https://images.unsplash.com/photo-1622254936966-4a3c4def576f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Área de Resíduos', description: 'Espaço para práticas de gestão e tratamento de resíduos.', image: 'https://images.unsplash.com/photo-1622254936966-4a3c4def576f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Viveiro de Mudas', description: 'Produção de mudas para projetos de reflorestamento.', image: 'https://images.unsplash.com/photo-1592079927431-3f8ced0dacc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Empresas', description: 'Gestão ambiental corporativa' },
            { title: 'Órgãos Públicos', description: 'Fiscalização e licenciamento ambiental' },
            { title: 'Indústrias', description: 'Controle de poluição e resíduos' },
            { title: 'ONGs', description: 'Projetos socioambientais' }
        ],
        amsInfo: {
            title: 'Continue seus estudos com o AMS',
            description: 'Após concluir o curso técnico, você pode ingressar diretamente na Fatec através do programa AMS, sem vestibular!',
            fatecCourses: ['Tecnologia Ambiental', 'Gestão Ambiental', 'Saneamento Ambiental']
        }
    },
    {
        id: 'administracao',
        title: 'Técnico em Administração',
        shortTitle: 'Administração',
        duration: '3 anos (Integrado ao Ensino Médio)',
        amsStatus: 'nao-possui',
        description: 'O Curso Técnico em Administração forma profissionais capazes de atuar em diversas áreas administrativas de empresas públicas e privadas. Você aprenderá sobre gestão de pessoas, finanças, marketing e logística.',
        heroImage: 'https://images.unsplash.com/photo-1550660473-aed955e2e2a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        practicalActivities: [
            { title: 'Gestão de Pessoas', description: 'Aprenda processos de recrutamento, seleção e desenvolvimento de equipes.' },
            { title: 'Gestão Financeira', description: 'Controle orçamentos, fluxo de caixa e análise de investimentos.' },
            { title: 'Marketing', description: 'Desenvolva estratégias de marketing e relacionamento com clientes.' },
            { title: 'Logística', description: 'Gerencie estoques, compras e cadeia de suprimentos.' },
            { title: 'Empreendedorismo', description: 'Elabore planos de negócio e desenvolva visão empreendedora.' },
            { title: 'Processos Administrativos', description: 'Otimize rotinas e processos administrativos organizacionais.' }
        ],
        laboratories: [
            { title: 'Lab. Gestão', description: 'Softwares empresariais e simuladores de gestão.', image: 'https://images.unsplash.com/photo-1550660473-aed955e2e2a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Finanças', description: 'Ferramentas para análise financeira e contábil.', image: 'https://images.unsplash.com/photo-1550660473-aed955e2e2a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Sala de Recursos Humanos', description: 'Espaço para práticas de RH e desenvolvimento pessoal.', image: 'https://images.unsplash.com/photo-1550660473-aed955e2e2a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Empresas', description: 'Setores administrativos diversos' },
            { title: 'Financeiro', description: 'Controle financeiro e contábil' },
            { title: 'Recursos Humanos', description: 'Gestão de pessoas e talentos' },
            { title: 'Comércio', description: 'Gestão comercial e vendas' }
        ],
        amsInfo: {
            title: 'Continue seus estudos com o AMS',
            description: 'Após concluir o curso técnico, você pode ingressar diretamente na Fatec através do programa AMS, sem vestibular!',
            fatecCourses: ['Gestão Empresarial', 'Gestão Comercial', 'Gestão de Recursos Humanos', 'Logística']
        }
    },
    {
        id: 'farmacia',
        title: 'Técnico em Farmácia',
        shortTitle: 'Farmácia',
        duration: '1 ano e meio ( Não integrado ao Ensino Médio)',
        amsStatus: 'nao-possui',
        description: 'O Curso Técnico em Farmácia forma profissionais aptos a atuar em farmácias, drogarias, laboratórios e indústrias farmacêuticas. Você aprenderá sobre medicamentos, manipulação farmacêutica e controle de qualidade.',
        heroImage: 'https://images.unsplash.com/photo-1523243319451-54b60322f948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        practicalActivities: [
            { title: 'Manipulação Farmacêutica', description: 'Prepare medicamentos manipulados seguindo prescrições e técnicas adequadas.' },
            { title: 'Dispensação de Medicamentos', description: 'Atenda clientes orientando sobre uso correto de medicamentos.' },
            { title: 'Controle de Qualidade', description: 'Realize análises de qualidade de medicamentos e matérias-primas.' },
            { title: 'Farmacologia', description: 'Compreenda mecanismos de ação e interações medicamentosas.' },
            { title: 'Gestão Farmacêutica', description: 'Gerencie estoques, controle de receituário e documentação sanitária.' },
            { title: 'Atenção Farmacêutica', description: 'Promova o uso racional de medicamentos e cuidado ao paciente.' }
        ],
        laboratories: [
            { title: 'Lab. Manipulação', description: 'Equipamentos para manipulação magistral de medicamentos.', image: 'https://images.unsplash.com/photo-1523243319451-54b60322f948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Lab. Análises Clínicas', description: 'Infraestrutura para análises clínicas e farmacêuticas.', image: 'https://images.unsplash.com/photo-1614934273187-c83f8780fad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' },
            { title: 'Farmácia Escola', description: 'Ambiente simulado de farmácia para práticas de atendimento.', image: 'https://images.unsplash.com/photo-1523243319451-54b60322f948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600' }
        ],
        careerAreas: [
            { title: 'Farmácias e Drogarias', description: 'Atendimento e dispensação de medicamentos' },
            { title: 'Hospitais', description: 'Farmácia hospitalar e central de abastecimento' },
            { title: 'Indústria Farmacêutica', description: 'Produção e controle de qualidade' },
            { title: 'Laboratórios', description: 'Análises clínicas e farmacêuticas' }
        ]
    }
];

// Depoimentos gerais
const testimonials = [
    {
        name: 'Ana Paula Silva',
        text: 'A Etec me preparou para o mercado de trabalho. Hoje trabalho em um hospital renomado e me sinto realizada!',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
        position: 'Formada em Nutrição - 2023'
    },
    {
        name: 'Júlia Mendes',
        text: 'Fazer o ensino médio, técnico e já ter vaga garantida na faculdade é o melhor caminho!',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
        position: 'Aluna AMS - 2025'
    },
    {
        name: 'Carlos Eduardo',
        text: 'Os professores são excelentes e as aulas práticas fizeram toda a diferença. Consegui estágio antes de formar!',
        image: 'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
        position: 'Formado em ADS - 2022'
    },
    {
        name: 'Mariana Costa',
        text: 'A infraestrutura da escola é incrível! Os laboratórios são modernos e nos dão experiência real.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
        position: 'Formanda em Química - 2025'
    },
    {
        name: 'Felipe Santos',
        text: 'Graças ao AMS, entrei direto na Fatec e hoje faço faculdade de Agronegócio. Sem vestibular!',
        image: 'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
        position: 'Formado em Agronegócio - 2023'
    },
    {
        name: 'Rafael Lima',
        text: 'Trabalho em uma multinacional e tudo começou aqui na Etec. Gratidão eterna!',
        image: 'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
        position: 'Formado em Química - 2024'
    }
];

// Função helper para buscar curso por ID
function getCourseById(id) {
    return coursesData.find(course => course.id === id);
}

// Função helper para obter badge de AMS
function getAMSBadge(status) {
    const badges = {
        'disponivel': { text: 'AMS Disponível', class: 'disponivel' },
        'opcional': { text: 'AMS Opcional', class: 'opcional' },
        'nao-possui': { text: 'Não possui AMS', class: 'nao-possui' }
    };
    return badges[status];
}
