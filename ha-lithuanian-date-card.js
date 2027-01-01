class LithuanianDateCard extends HTMLElement {
  // Zodiako ženklų ikonų žodynas
  static get ZODIAC_ICONS() {
    return {
      'Avinas': 'mdi:zodiac-aries',
      'Tauras': 'mdi:zodiac-taurus',
      'Dvyniai': 'mdi:zodiac-gemini',
      'Vėžys': 'mdi:zodiac-cancer',
      'Liūtas': 'mdi:zodiac-leo',
      'Mergelė': 'mdi:zodiac-virgo',
      'Svarstyklės': 'mdi:zodiac-libra',
      'Skorpionas': 'mdi:zodiac-scorpio',
      'Šaulys': 'mdi:zodiac-sagittarius',
      'Ožiaragis': 'mdi:zodiac-capricorn',
      'Vandenis': 'mdi:zodiac-aquarius',
      'Žuvys': 'mdi:zodiac-pisces'
    };
  }

  // Supported MDI icons and locally embedded SVGs for animals missing from MDI.
  static get CHINESE_ZODIAC_ICONS() {
    const rabbit = { mdi: 'mdi:rabbit' };
    const goat = { svg: 'M8 8C5 6 4 3 6 1.8C6 4 8 4.5 10 6M16 8C19 6 20 3 18 1.8C18 4 16 4.5 14 6M8 8Q12 5 16 8L15 14L13.5 16H10.5L9 14ZM8 8L3 7L4 10L8.5 11M16 8L21 7L20 10L15.5 11M10.5 16L10.7 19L12 22L13.3 19L13.5 16M10 10.5h.2M13.8 10.5h.2M11 14h2' };
    const cow = { mdi: 'mdi:cow' };
    const rat = { mdi: 'mdi:rodent' };
    const pig = { mdi: 'mdi:pig' };
    return {
      'žiurkė': rat, 'pelė': rat,
      'jautis': cow, 'bulius': cow, 'karvė': cow,
      'tigras': { svg: 'M6 7C1 7 1 2 5 3L8 5Q12 3.5 16 5L19 3C23 2 23 7 18 7Q21 10 20 15Q19 21 12 22Q5 21 4 15Q3 10 6 7ZM9 6l1 3M15 6l-1 3M12 5v4M5 11l3 2M19 11l-3 2M5 15l3 1M19 15l-3 1M9 10h.2M14.8 10h.2M10.5 14h3L12 16ZM12 16v2M12 18l-3 1M12 18l3 1' },
      'triušis': rabbit, 'kiškis': rabbit,
      'drakonas': { svg: 'M5 21V15L2 12L6 10L7 6L10 7L10 2L15 6L19 3L18 8L22 11L21 15H15L12 18L16 21M7 6L5 3M6 10L3 9M12 10l.3.2M19 12h.2M15 15L17 17M8 15l2 3M5 21h2' },
      'gyvatė': { mdi: 'mdi:snake' },
      'arklys': { mdi: 'mdi:horse' },
      'ožka': goat, 'ožys': goat, 'avis': goat, 'avinas': goat,
      'beždžionė': { svg: 'M6 9C1 5 0 15 5 15M18 9C23 5 24 15 19 15M5 11C5 4 19 4 19 11V15Q19 21 12 22Q5 21 5 15ZM8 12Q8 8 12 11Q16 8 16 12L17 16Q17 19 12 19Q7 19 7 16ZM9.5 13h.2M14.3 13h.2M10 17Q12 18 14 17M10 5L12 2L14 5' },
      'gaidys': { svg: 'M8 8L6 5Q5 2 8 3L10 5Q9 1 12 2L14 5Q16 2 17 5L16 8Q19 9 19 12L22 14L19 15Q20 18 17 18L16 16L13 16L10 21H3Q6 17 6 13Q6 10 8 8ZM16 11h.2M19 12v3M5 17Q8 18 10 16' },
      'šuo': { mdi: 'mdi:dog' },
      'kiaulė': pig, 'šernas': pig
    };
  }

  set hass(hass) {
    if (!this.content) {
      this.innerHTML = `
        <ha-card>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&display=swap');
            
            ha-card {
              background-color: rgb(28, 28, 28);
              border-radius: 12px;
              padding: 12px 24px;
              color: white;
            }
            
            .date-time-card {
              display: flex;
              flex-direction: column;
              gap: 8px;
            }

            .moon-container {
              display: flex;
              justify-content: flex-end;
              align-items: center;
              margin-bottom: 8px;
              color: rgba(255, 255, 255, 0.8);
              font-size: 14px;
              padding: 0 8px;
            }

            .moon-info {
              display: flex;
              align-items: center;
              gap: 8px;
            }
            
            .header {
              text-align: center;
            }
            
            .month {
              font-family: "Crimson Pro", serif;
              font-weight: 700;
              font-size: 24px;
              margin: 0;
              color: rgb(221, 221, 221);
            }
            
            .year {
              font-family: "Crimson Pro", serif;
              font-size: 18px;
              color: rgba(255, 255, 255, 0.9);
              margin: 2px 0;
            }
            
            .time-info {
              display: flex;
              flex-direction: row;
              justify-content: space-between;
              gap: 8px;
              font-size: 13px;
              color: rgba(255, 255, 255, 0.8);
              text-align: center;
              margin: 4px 0;
            }
            
            .time-group {
              display: flex;
              flex-direction: column;
              align-items: center;
              flex: 1;
              gap: 2px;
            }
            
            .time-label {
              opacity: 0.8;
            }
            
            .time-value {
              font-weight: 600;
            }
            
            .day-number {
              font-family: "Crimson Pro", serif;
              font-weight: 700;
              font-size: 96px;
              line-height: 86px;
              text-align: center;
              margin: 8px 0;
              color: rgb(221, 221, 221);
            }
            
            .weekday {
              font-family: "Crimson Pro", serif;
              font-weight: 600;
              font-size: 24px;
              line-height: 24px;
              text-align: center;
              margin: 4px 0;
              color: rgb(255, 255, 255);
            }
            
            .names {
              text-align: center;
              margin: 4px 0;
              color: rgba(255, 255, 255, 0.8);
              font-size: 13px;
            }
            
            .holidays {
              text-align: center;
              margin: 4px 0;
              font-size: 16px;
              font-weight: 600;
              font-family: "Crimson Pro", serif;
              color: rgb(255, 255, 255);
            }
            
            .proverb {
              text-align: center;
              font-style: italic;
              margin: 4px 0;
              color: rgba(255, 255, 255, 0.8);
              font-size: 13px;
            }

            .footer-info {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 8px;
              margin-top: 16px;
              padding-top: 16px;
              border-top: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .zodiac-info, .chinese-zodiac {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 4px;
              text-align: center;
              font-size: 13px;
              color: rgba(255, 255, 255, 0.8);
            }

            .chinese-zodiac-icon {
              width: 24px;
              height: 24px;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
            }

            .chinese-zodiac-icon svg {
              width: 24px;
              height: 24px;
              color: inherit;
            }

            .moon-phase {
              white-space: nowrap;
            }
            
            ha-icon {
              --mdc-icon-size: 24px;
              color: rgba(255, 255, 255, 0.8);
            }
          </style>
          <div class="date-time-card">
            <div class="moon-container">
              <div class="moon-info">
                <ha-icon icon="mdi:moon-full"></ha-icon>
                <span class="moon-phase"></span>
              </div>
            </div>

            <div class="header">
              <div class="month"></div>
              <div class="year"></div>
            </div>
            
            <div class="time-info">
              <div class="time-group">
                <span class="time-label">Saulė teka</span>
                <span class="time-value sunrise"></span>
              </div>
              <div class="time-group">
                <span class="time-label">Saulė leidžiasi</span>
                <span class="time-value sunset"></span>
              </div>
              <div class="time-group">
                <span class="time-label">Dienos ilgumas</span>
                <span class="time-value daylength"></span>
              </div>
            </div>
            
            <div class="day-number"></div>
            <div class="weekday"></div>
            
            <div class="names"></div>
            <div class="holidays"></div>
            <div class="proverb"></div>

            <div class="footer-info">
              <div class="zodiac-info">
                <ha-icon icon="mdi:zodiac-capricorn"></ha-icon>
                <span class="zodiac-sign"></span>
              </div>
              <div class="chinese-zodiac">
                <span class="chinese-zodiac-icon" aria-hidden="true">
                  <ha-icon icon="mdi:help-circle-outline"></ha-icon>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display: none">
                    <path></path>
                  </svg>
                </span>
                <span class="chinese-zodiac-sign"></span>
              </div>
            </div>
          </div>
        </ha-card>
      `;
      this.content = true;
    }
    const entityId = this.config.entity || 'sensor.daylt_info';
    const state = hass.states[entityId];

    if (state) {
      const attributes = state.attributes;
      const isRedDay = attributes.is_red_day;
      
      // Get month from sensor.date; fall back to browser date if unavailable
      const months = [
        'Sausis', 'Vasaris', 'Kovas', 'Balandis',
        'Gegužė', 'Birželis', 'Liepa', 'Rugpjūtis',
        'Rugsėjis', 'Spalis', 'Lapkritis', 'Gruodis'
      ];

      let monthName = months[new Date().getMonth()];
      const dateState = hass.states['sensor.date'];

      if (dateState && dateState.state) {
        const parts = dateState.state.split('-');
        if (parts.length === 3) {
          const monthIndex = Number(parts[1]) - 1;
          if (monthIndex >= 0 && monthIndex <= 11) {
            monthName = months[monthIndex];
          }
        }
      }
      
      // Update zodiac sign and icon
      const zodiacSign = this.querySelector('.zodiac-sign');
      const zodiacIcon = this.querySelector('.zodiac-info ha-icon');
      const currentZodiac = attributes.zodiakas || 'Ožiaragis';
      zodiacSign.textContent = currentZodiac;
      zodiacIcon.setAttribute('icon', LithuanianDateCard.ZODIAC_ICONS[currentZodiac] || 'mdi:zodiac-capricorn');

      // Update Chinese zodiac using local icons; no external image request is needed.
      const chineseZodiacSign = this.querySelector('.chinese-zodiac-sign');
      const chineseZodiacIcon = this.querySelector('.chinese-zodiac-icon ha-icon');
      const chineseZodiacSvg = this.querySelector('.chinese-zodiac-icon svg');
      const currentChineseZodiac = String(attributes.kinu_zodiakas || '').trim() || 'Nerasta';
      chineseZodiacSign.textContent = currentChineseZodiac;
      const zodiacKey = currentChineseZodiac.toLocaleLowerCase('lt-LT').normalize('NFC');
      const icons = LithuanianDateCard.CHINESE_ZODIAC_ICONS;
      const animalIcon = Object.prototype.hasOwnProperty.call(icons, zodiacKey)
        ? icons[zodiacKey] : { mdi: 'mdi:help-circle-outline' };

      if (animalIcon.svg) {
        chineseZodiacSvg.querySelector('path').setAttribute('d', animalIcon.svg);
        chineseZodiacSvg.style.display = 'block';
        chineseZodiacIcon.style.display = 'none';
      } else {
        chineseZodiacIcon.setAttribute('icon', animalIcon.mdi);
        chineseZodiacIcon.style.display = '';
        chineseZodiacSvg.style.display = 'none';
      }

      // Update moon phase icon and text
      const moonIcon = this.querySelector('.moon-info ha-icon');
      const moonPhase = attributes.menulio_faze?.toLowerCase() || '';
      const moonPhaseText = this.querySelector('.moon-phase');
      let moonIconName = 'mdi:moon-full';

      if (moonPhase.includes('jaunatis')) {
        moonIconName = 'mdi:moon-new';
      } else if (moonPhase.includes('priešpilnis')) {
        moonIconName = 'mdi:moon-waxing-gibbous';
      } else if (moonPhase.includes('pilnatis')) {
        moonIconName = 'mdi:moon-full';
      } else if (moonPhase.includes('delčia')) {
        moonIconName = 'mdi:moon-waning-gibbous';
      }

      moonIcon.setAttribute('icon', moonIconName);
      moonPhaseText.textContent = `${attributes.menulio_faze}\n${attributes.menulio_diena}`;

      // Update day number with red day check
      const dayNumber = this.querySelector('.day-number');
      dayNumber.textContent = new Date().getDate();
      dayNumber.style.color = isRedDay ? 'rgb(255, 59, 59)' : 'rgb(221, 221, 221)';

      // Update weekday with red day check
      const weekday = this.querySelector('.weekday');
      weekday.textContent = attributes.savaites_diena;
      weekday.style.color = isRedDay ? 'rgb(255, 59, 59)' : 'rgb(255, 255, 255)';
      
      // Update holidays with red day check
      const holidays = this.querySelector('.holidays');
      holidays.textContent = attributes.sventes;
      holidays.style.color = isRedDay ? 'rgb(255, 59, 59)' : 'rgb(255, 255, 255)';
      
      // Update all other elements
      const monthElem = this.querySelector('.month');
      if (monthElem) {
        monthElem.textContent = monthName;
      }
      const yearElem = this.querySelector('.year');
      yearElem.textContent = new Date().getFullYear();
      this.querySelector('.sunrise').textContent = attributes.saule_teka;
      this.querySelector('.sunset').textContent = attributes.saule_leidziasi;
      this.querySelector('.daylength').textContent = attributes.dienos_ilgumas;
      this.querySelector('.names').textContent = attributes.vardadieniai;
      this.querySelector('.proverb').textContent = attributes.patarle;
    }
  }

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    this.config = config;
  }

  getCardSize() {
    return 4;
  }
}

customElements.define('ha-lithuanian-date-card', LithuanianDateCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "ha-lithuanian-date-card",
  name: "Lithuanian Date Card",
  description: "A card that displays Lithuanian calendar information"
});
