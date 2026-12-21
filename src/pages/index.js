
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const funcionalidades = [
  {
    titulo: 'Gestão de eventos',
    descricao: 'Cria, consulta, edita e elimina eventos do festival.',
    icon: '🎪',
  },
  {
    titulo: 'Controlo de despesas',
    descricao: 'Regista despesas e acompanha os orçamentos disponíveis.',
    icon: '💰',
  },
  {
    titulo: 'Fornecedores',
    descricao: 'Organiza os fornecedores e associa-os aos respetivos eventos.',
    icon: '🤝',
  },
  {
    titulo: 'Participantes e bilhetes',
    descricao: 'Gere participantes e acompanha os bilhetes vendidos.',
    icon: '🎟️',
  },
  {
    titulo: 'Receitas',
    descricao: 'Consulta as receitas obtidas através da venda de bilhetes.',
    icon: '📊',
  },
  {
    titulo: 'Resumo financeiro',
    descricao: 'Analisa os resultados financeiros e acompanha o estado do festival.',
    icon: '📈',
  },
];

export default function Home() {
  return (
    <Layout
      title="Página Inicial"
      description="Conhece a aplicação Gestão de Festivais e as suas funcionalidades."
    >
      <header className={`hero hero--primary ${styles.heroBanner}`}>
        <div className="container">
          <Heading as="h1" className="hero__title">
            Gestão de Festivais
          </Heading>

          <p className="hero__subtitle">
            Organiza eventos, gere despesas e acompanha os resultados.
            Tudo numa única aplicação.
          </p>

          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro"
            >
              Explorar documentação
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="container margin-vert--xl">
          <div className="text--center margin-bottom--lg">
            <Heading as="h2">O que é a Gestão de Festivais?</Heading>
            <p>
              É uma aplicação desenvolvida em Python que simplifica a
              organização e gestão de festivais e eventos. Permite centralizar
              informações importantes e acompanhar diferentes áreas da
              organização.
            </p>
          </div>
        </section>

        <section className="container margin-vert--xl">
          <div className="text--center margin-bottom--lg">
            <Heading as="h2">Principais funcionalidades</Heading>
            <p>
              Descobre as ferramentas disponíveis para gerir o teu festival.
            </p>
          </div>

          <div className="row">
            {funcionalidades.map((funcionalidade) => (
              <div
                className="col col--4 margin-bottom--lg"
                key={funcionalidade.titulo}
              >
                <div className="card padding--lg">
                  <div className="card__body">
                    <Heading as="h3">
                      {funcionalidade.icon} {funcionalidade.titulo}
                    </Heading>
                    <p>{funcionalidade.descricao}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="container margin-vert--xl text--center">
          <Heading as="h2">Tecnologias utilizadas</Heading>
          <p>
            O projeto utiliza diferentes ferramentas para o desenvolvimento,
            armazenamento e documentação da aplicação.
          </p>

          <p>
            <strong>Python</strong> · <strong>JSON</strong> ·{' '}
            <strong>Git</strong> · <strong>GitHub</strong> ·{' '}
            <strong>Docusaurus</strong>
          </p>
        </section>

        <section className="hero hero--secondary margin-top--xl">
          <div className="container text--center padding-vert--lg">
            <Heading as="h2">Queres saber mais?</Heading>
            <p>
              Consulta a documentação para conheceres melhor a aplicação.
            </p>
            <Link
              className="button button--primary button--lg"
              to="/docs/intro"
            >
              Consultar documentação
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
