import React from 'react';
import Layout from '@theme/Layout';
import styles from './equipa.module.css';

// Lista com os elementos da equipa e o que cada um fez
const membros = [
  {
    nome: 'Vasco Silva',
    tp2: 'Criação e eliminação de eventos, despesas, fornecedores, orçamento e armazenamento em JSON.',
    tp3: 'Configuração do site e página inicial.',
  },
  {
    nome: 'Tomás Cruz',
    tp2: 'Consulta de eventos e registo de bilhetes vendidos.',
    tp3: 'Página de instalação e documentação das suas funcionalidades.',
  },
  {
    nome: 'Miguel Palma',
    tp2: 'Edição de eventos, participantes, receita dos bilhetes, resumo financeiro e associação de fornecedores.',
    tp3: 'Página da equipa, documentação das suas funcionalidades e blog.',
  },
];

// Tecnologias e ferramentas usadas no projeto
const tecnologias = [
  'Python', 'JSON', 'Git', 'GitHub', 'Trello',
  'VS Code', 'Docusaurus', 'Markdown', 'JavaScript (React)',
];

// Devolve as iniciais do nome (ex.: "Miguel Palma" -> "MP")
function iniciais(nome) {
  return nome.split(' ').map((parte) => parte[0]).join('');
}

export default function Equipa() {
  return (
    <Layout title="Equipa" description="Conhece a equipa do projeto Gestão de Festivais">
      <main style={{ padding: '3rem' }}>
        <h1 style={{ textAlign: 'center' }}>A Nossa Equipa</h1>
        <p style={{ textAlign: 'center' }}>
          Somos três estudantes do CTeSP em Sistemas e Tecnologias de Informação
          (ISE, Universidade do Algarve) e desenvolvemos a aplicação Gestão de
          Festivais na unidade curricular de Ambientes de Desenvolvimento Colaborativo.
        </p>

      {/* Um cartão para cada elemento da lista "membros" */}
     <div className={styles.grelha}>
       {membros.map((membro) => (
         <div key={membro.nome} className={styles.cartao}>
           <div className={styles.avatar}>{iniciais(membro.nome)}</div>
           <h2>{membro.nome}</h2>
           <p><strong>Aplicação (TP2):</strong> {membro.tp2}</p>
           <p><strong>Site (TP3):</strong> {membro.tp3}</p>
         </div>
       ))}
     </div>
             <h2 style={{ textAlign: 'center' }}>Tecnologias utilizadas</h2>
        <div className={styles.tecnologias}>
          {tecnologias.map((tecnologia) => (
            <span key={tecnologia} className={styles.etiqueta}>{tecnologia}</span>
          ))}
        </div>
      </main>
    </Layout>
  );
}