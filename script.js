'use strict';


/* ============================================================
   UTILITÁRIOS
============================================================ */

const $ = (selector, scope = document) => {
  return scope.querySelector(selector);
};

const $$ = (selector, scope = document) => {
  return [...scope.querySelectorAll(selector)];
};


/* ============================================================
   MENU RESPONSIVO
============================================================ */

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');

if (menuToggle && mainNav) {

  menuToggle.addEventListener('click', () => {

    const isOpen = mainNav.classList.toggle('open');

    menuToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuToggle.setAttribute(
      'aria-label',
      isOpen
        ? 'Fechar menu'
        : 'Abrir menu'
    );

  });


  $$('.main-nav a').forEach(link => {

    link.addEventListener('click', () => {

      mainNav.classList.remove('open');

      menuToggle.setAttribute(
        'aria-expanded',
        'false'
      );

      menuToggle.setAttribute(
        'aria-label',
        'Abrir menu'
      );

    });

  });

}


/* ============================================================
   BARRA DE PROGRESSO
============================================================ */

const progressBar = $('#progressBar');

function updateScrollProgress() {

  if (!progressBar) {
    return;
  }

  const scrollTop =
    window.scrollY ||
    document.documentElement.scrollTop;

  const documentHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress =
    documentHeight > 0
      ? (scrollTop / documentHeight) * 100
      : 0;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener(
  'scroll',
  updateScrollProgress,
  { passive: true }
);

updateScrollProgress();


/* ============================================================
   ANIMAÇÕES DE ENTRADA
============================================================ */

const revealElements = $$('.reveal');

if ('IntersectionObserver' in window) {

  const revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

          revealObserver.unobserve(
            entry.target
          );

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add('visible');
  });

}


/* ============================================================
   GRÁFICO
============================================================ */

const efficiencyChart = $('#efficiencyChart');

const chartData = [
  {
    label: 'Manejo\nconvencional',
    value: 48
  },

  {
    label: 'Monitoramento',
    value: 62
  },

  {
    label: 'Precisão',
    value: 76
  },

  {
    label: 'Otimização',
    value: 88
  },

  {
    label: 'Gestão\nintegrada',
    value: 94
  }
];

function createEfficiencyChart() {

  if (!efficiencyChart) {
    return;
  }

  efficiencyChart.innerHTML = '';

  chartData.forEach(item => {

    const itemElement =
      document.createElement('div');

    itemElement.className =
      'bar-item';

    const valueElement =
      document.createElement('div');

    valueElement.className =
      'bar-value';

    valueElement.textContent =
      `${item.value}%`;

    const bar =
      document.createElement('div');

    bar.className =
      'bar';

    bar.style.height =
      `${item.value}%`;

    const label =
      document.createElement('div');

    label.className =
      'bar-label';

    label.innerHTML =
      item.label.replace(/\n/g, '<br>');

    itemElement.appendChild(valueElement);
    itemElement.appendChild(bar);
    itemElement.appendChild(label);

    efficiencyChart.appendChild(
      itemElement
    );

  });

}

createEfficiencyChart();


/* ============================================================
   MODAIS
============================================================ */

const modal = $('#contentModal');
const modalTitle = $('#modalTitle');
const modalBody = $('#modalBody');
const modalKicker = $('#modalKicker');

const modalContent = {

  precision: {
    kicker: 'APLICAÇÃO PRÁTICA',
    title: 'Agricultura de precisão',
    body: `
      <p>
        Em uma propriedade com diferenças de solo, umidade e produtividade,
        tratar toda a área exatamente da mesma forma pode gerar desperdícios.
      </p>

      <p>
        A agricultura de precisão permite combinar mapas, sensores,
        imagens e histórico de produção para identificar zonas
        que precisam de manejos diferentes.
      </p>

      <ul>
        <li>Mapear diferenças dentro do talhão;</li>
        <li>Identificar áreas que precisam de atenção;</li>
        <li>Aplicar insumos de maneira mais localizada;</li>
        <li>Acompanhar os resultados e ajustar o manejo.</li>
      </ul>
    `
  },


  irrigation: {
    kicker: 'APLICAÇÃO PRÁTICA',
    title: 'Irrigação inteligente',
    body: `
      <p>
        Irrigar de forma eficiente significa fornecer água de acordo
        com a necessidade da cultura e as condições do ambiente.
      </p>

      <p>
        Sensores de umidade, informações climáticas e sistemas automatizados
        podem auxiliar o produtor a decidir quando e quanto irrigar.
      </p>

      <ul>
        <li>Monitorar umidade do solo;</li>
        <li>Observar previsão e condições climáticas;</li>
        <li>Ajustar tempo e volume de irrigação;</li>
        <li>Verificar resultados após a aplicação.</li>
      </ul>
    `
  },


  drone: {
    kicker: 'APLICAÇÃO PRÁTICA',
    title: 'Drones agrícolas',
    body: `
      <p>
        Drones podem funcionar como uma ferramenta de observação
        rápida da propriedade.
      </p>

      <p>
        Imagens aéreas ajudam a localizar áreas com diferenças
        de desenvolvimento, falhas, estresse ou outros sinais
        que merecem inspeção.
      </p>

      <ul>
        <li>Produzir imagens aéreas;</li>
        <li>Mapear áreas específicas;</li>
        <li>Comparar diferentes momentos da lavoura;</li>
        <li>Direcionar a vistoria para locais prioritários.</li>
      </ul>
    `
  },


  solar: {
    kicker: 'APLICAÇÃO PRÁTICA',
    title: 'Energia renovável no campo',
    body: `
      <p>
        A energia solar pode ser utilizada em diferentes atividades
        rurais, dependendo da infraestrutura existente.
      </p>

      <p>
        Uma aplicação interessante é utilizar sistemas solares
        para apoiar equipamentos como bombas, iluminação,
        refrigeração e outras operações.
      </p>

      <ul>
        <li>Avaliar a demanda energética;</li>
        <li>Dimensionar o sistema;</li>
        <li>Instalar os equipamentos adequadamente;</li>
        <li>Monitorar produção e consumo.</li>
      </ul>
    `
  },


  case: {
    kicker: 'CASO PRÁTICO',
    title: 'Fluxo de uma irrigação orientada por dados',
    body: `
      <p>
        Um modelo simplificado pode seguir quatro etapas:
      </p>

      <ul>
        <li>
          <strong>1. Medir:</strong>
          sensores e observações coletam informações.
        </li>

        <li>
          <strong>2. Interpretar:</strong>
          os dados são analisados em conjunto com clima,
          solo e necessidade da cultura.
        </li>

        <li>
          <strong>3. Aplicar:</strong>
          o sistema direciona a irrigação conforme o planejamento.
        </li>

        <li>
          <strong>4. Monitorar:</strong>
          os resultados são acompanhados para fazer ajustes.
        </li>
      </ul>

      <p>
        A ideia principal é substituir decisões baseadas apenas
        em estimativas por decisões apoiadas em informações.
      </p>
    `
  }

};


function openModal(type) {

  const content = modalContent[type];

  if (!content || !modal) {
    return;
  }

  modalKicker.textContent =
    content.kicker;

  modalTitle.textContent =
    content.title;

  modalBody.innerHTML =
    content.body;

  modal.classList.add('active');

  modal.setAttribute(
    'aria-hidden',
    'false'
  );

  document.body.style.overflow =
    'hidden';

}


function closeModal() {

  if (!modal) {
    return;
  }

  modal.classList.remove('active');

  modal.setAttribute(
    'aria-hidden',
    'true'
  );

  document.body.style.overflow =
    '';

}


$$('[data-modal]').forEach(button => {

  button.addEventListener('click', () => {

    openModal(
      button.dataset.modal
    );

  });

});


$$('[data-close-modal]').forEach(element => {

  element.addEventListener(
    'click',
    closeModal
  );

});


document.addEventListener(
  'keydown',
  event => {

    if (
      event.key === 'Escape' &&
      modal?.classList.contains('active')
    ) {
      closeModal();
    }

  }
);


/* ============================================================
   QUIZ
============================================================ */

const questions = [

  {
    q: 'Qual tecnologia ajuda a identificar diferenças dentro de uma mesma área de cultivo?',
    a: [
      'Agricultura de precisão',
      'Queimada controlada em qualquer situação',
      'Irrigação por tempo fixo para toda a área',
      'Descarte de dados de campo'
    ],
    c: 0,
    tip:
      'A agricultura de precisão usa informações espaciais para apoiar decisões localizadas.'
  },


  {
    q: 'Qual é uma boa função de sensores na irrigação?',
    a: [
      'Aumentar a água automaticamente, sempre',
      'Medir condições como umidade para apoiar a decisão',
      'Substituir toda observação de campo',
      'Garantir produtividade independentemente do clima'
    ],
    c: 1,
    tip:
      'Sensores ajudam a medir. A decisão depende do contexto e do manejo.'
  },


  {
    q: 'Qual alternativa representa melhor uma prática de conservação do solo?',
    a: [
      'Deixar o solo sempre exposto',
      'Eliminar toda diversidade de culturas',
      'Usar cobertura vegetal e manejo adequado',
      'Aumentar o trânsito de máquinas sem planejamento'
    ],
    c: 2,
    tip:
      'Cobertura e manejo adequado ajudam a proteger o solo e reduzir processos erosivos.'
  },


  {
    q: 'Qual afirmação melhor resume a relação entre tecnologia e sustentabilidade?',
    a: [
      'Tecnologia sempre gera impacto zero',
      'Tecnologia só serve para aumentar produção',
      'Tecnologia pode aumentar eficiência quando é bem aplicada',
      'Tecnologia substitui planejamento'
    ],
    c: 2,
    tip:
      'A tecnologia é uma ferramenta. O resultado depende da forma como é aplicada.'
  },


  {
    q: 'Qual é a pergunta central de uma solução sustentável?',
    a: [
      'Como usar mais recursos rapidamente?',
      'Como fazer a mesma coisa sem medir?',
      'Como reduzir eficiência para preservar?',
      'Como gerar valor preservando recursos e pensando no longo prazo?'
    ],
    c: 3,
    tip:
      'O equilíbrio busca produtividade, viabilidade e conservação em conjunto.'
  }

];


let quizIndex = 0;
let quizScore = 0;
let answered = false;

const quizBox = $('#quizBox');


function renderQuiz() {

  if (!quizBox) {
    return;
  }


  if (quizIndex >= questions.length) {

    const percent =
      Math.round(
        (quizScore / questions.length) * 100
      );


    const msg =
      percent >= 80
        ? 'Ótimo domínio!'
        : percent >= 60
          ? 'Boa base — continue explorando.'
          : 'Você já começou. Agora vale revisar os conceitos!';


    quizBox.innerHTML = `
      <div class="quiz-score">

        <span>
          Resultado
        </span>

        <strong>
          ${quizScore}/${questions.length}
        </strong>

        <p>
          ${msg}
        </p>

        <button
          class="btn btn-dark"
          id="quizRestart"
        >
          Refazer quiz
        </button>

      </div>
    `;


    const restartButton =
      $('#quizRestart');


    restartButton.addEventListener(
      'click',
      () => {

        quizIndex = 0;
        quizScore = 0;
        answered = false;

        renderQuiz();

      }
    );


    return;
  }


  const item =
    questions[quizIndex];

  answered = false;


  quizBox.innerHTML = `
    <div class="quiz-question">

      <h4>
        ${quizIndex + 1}. ${item.q}
      </h4>

      <div class="quiz-options">

        ${item.a
          .map(
            (option, index) => `
              <button
                class="quiz-option"
                data-choice="${index}"
              >
                ${option}
              </button>
            `
          )
          .join('')
        }

      </div>


      <div class="quiz-footer">

        <span class="quiz-progress">
          Questão ${quizIndex + 1}
          de ${questions.length}
        </span>

        <button
          class="quiz-next"
          id="quizNext"
          disabled
        >
          Próxima →
        </button>

      </div>


      <div
        id="quizHint"
        class="quiz-progress"
        style="margin-top:10px"
      ></div>

    </div>
  `;


  $$('.quiz-option', quizBox)
    .forEach(button => {

      button.addEventListener(
        'click',
        () => {

          if (answered) {
            return;
          }

          answered = true;

          const choice =
            Number(
              button.dataset.choice
            );

          const correct =
            choice === item.c;


          if (correct) {
            quizScore++;
          }


          button.classList.add(
            correct
              ? 'correct'
              : 'wrong'
          );


          const optionButtons =
            $$('.quiz-option', quizBox);


          optionButtons[item.c]
            .classList.add('correct');


          $('#quizHint').textContent =
            item.tip;


          $('#quizNext').disabled =
            false;

        }
      );

    });


  $('#quizNext').addEventListener(
    'click',
    () => {

      if (!answered) {
        return;
      }

      quizIndex++;

      renderQuiz();

    }
  );

}


renderQuiz();


/* ============================================================
   CALCULADORA
============================================================ */

function autoNumber(selector) {

  const input =
    $(selector);

  if (!input) {
    return;
  }

  input.addEventListener(
    'input',
    () => {

      if (
        Number(input.value) < 1
      ) {
        input.value = 1;
      }

    }
  );

}


autoNumber('#calcArea');


const calcButton = $('#calcBtn');


if (calcButton) {

  calcButton.addEventListener(
    'click',
    () => {

      const area =
        Math.max(
          1,
          Number($('#calcArea').value) || 1
        );


      const water =
        Math.max(
          0,
          Number($('#calcWater').value) || 0
        );


      const reduction =
        Math.min(
          60,
          Math.max(
            0,
            Number($('#calcReduction').value) || 0
          )
        );


      const current =
        area * water;


      const saved =
        current * (reduction / 100);


      const projected =
        current - saved;


      $('#calcResult').innerHTML = `
        <strong>Simulação:</strong>
        uso atual ≈
        <b>${formatNumber(current)} L</b>
        por aplicação
        • economia potencial ≈
        <b>${formatNumber(saved)} L</b>
        • após redução:
        <b>${formatNumber(projected)} L</b>
      `;

    }
  );

}


function formatNumber(number) {

  return new Intl.NumberFormat(
    'pt-BR'
  ).format(
    Math.round(number)
  );

}


/* ============================================================
   MAPA INTERATIVO
============================================================ */

const regionData = {

  Norte:
    'Exemplo de foco: manejo territorial, conservação florestal, monitoramento e produção compatível com a paisagem.',

  Nordeste:
    'Exemplo de foco: eficiência hídrica, convivência com variabilidade climática e tecnologias de uso racional da água.',

  'Centro-Oeste':
    'Exemplo de foco: agricultura de precisão, manejo de solo e integração de informações para grandes áreas.',

  Sudeste:
    'Exemplo de foco: eficiência operacional, energia renovável, diversificação e redução de desperdícios.',

  Sul:
    'Exemplo de foco: conservação do solo, rotação de culturas e uso de dados para apoiar decisões locais.'

};


const mapInfo =
  $('#mapInfo');

const tooltip =
  $('#mapTooltip');


$$('.region').forEach(button => {

  const name =
    button.dataset.region;


  const activate =
    () => {

      $$('.region')
        .forEach(regionButton => {
          regionButton.classList.remove(
            'active'
          );
        });


      button.classList.add(
        'active'
      );


      if (tooltip) {
        tooltip.textContent =
          name;
      }


      if (mapInfo) {
        mapInfo.textContent =
          regionData[name];
      }

    };


  button.addEventListener(
    'mouseenter',
    activate
  );


  button.addEventListener(
    'focus',
    activate
  );


  button.addEventListener(
    'click',
    activate
  );

});


/* ============================================================
   FORMULÁRIO DE CONTATO
============================================================ */

const contactForm =
  $('#contactForm');

const formSuccess =
  $('#formSuccess');


if (contactForm) {

  contactForm.addEventListener(
    'submit',
    event => {

      event.preventDefault();


      const formData =
        new FormData(contactForm);


      const data =
        Object.fromEntries(
          formData.entries()
        );


      localStorage.setItem(
        'agrinho-contact-last',
        JSON.stringify(data)
      );


      if (formSuccess) {

        formSuccess.textContent =
          'Mensagem registrada localmente. Obrigado por participar!';

      }


      contactForm.reset();

    }
  );

}


/* ============================================================
   NEWSLETTER
============================================================ */

const newsletterForm =
  $('#newsletterForm');


if (newsletterForm) {

  const newsletterButton =
    newsletterForm.querySelector('button');

  const newsletterInput =
    newsletterForm.querySelector('input');


  if (
    newsletterButton &&
    newsletterInput
  ) {

    newsletterButton.addEventListener(
      'click',
      () => {

        if (
          !newsletterInput.value ||
          !newsletterInput.checkValidity()
        ) {

          newsletterInput.reportValidity();

          return;
        }


        localStorage.setItem(
          'agrinho-newsletter',
          newsletterInput.value
        );


        newsletterForm.innerHTML = `
          <strong style="color:#1c6442">
            Inscrição registrada. Obrigado!
          </strong>
        `;

      }
    );

  }

}


/* ============================================================
   BOTÃO VOLTAR AO TOPO
============================================================ */

const toTop =
  $('#toTop');


function updateToTop() {

  if (!toTop) {
    return;
  }


  if (
    window.scrollY > 500
  ) {

    toTop.classList.add(
      'visible'
    );

  } else {

    toTop.classList.remove(
      'visible'
    );

  }

}


window.addEventListener(
  'scroll',
  updateToTop,
  { passive: true }
);


updateToTop();


if (toTop) {

  toTop.addEventListener(
    'click',
    () => {

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    }
  );

}


/* ============================================================
   ANO AUTOMÁTICO DO RODAPÉ
============================================================ */

const year =
  $('#year');


if (year) {

  year.textContent =
    new Date().getFullYear();

}


/* ============================================================
   PARALLAX LEVE NO HERO
============================================================ */

const heroVisual =
  $('.hero-visual');

if (heroVisual) {

  window.addEventListener(
    'mousemove',
    event => {

      const x =
        (event.clientX /
          window.innerWidth -
          .5) * 10;

      const y =
        (event.clientY /
          window.innerHeight -
          .5) * 10;


      heroVisual.style.transform =
        `translate(${x}px, ${y}px)`;

    },
    { passive: true }
  );

}