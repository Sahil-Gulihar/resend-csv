const templates = {
  'hall-of-fame': require('./hall-of-fame'),
  'more-customers': require('./more-customers'),
  'friendly-neighbor': require('./friendly-neighbor'),
  'save-money': require('./save-money'),
  'super-short': require('./super-short'),
  'booking-link': require('./booking-link'),
};

const DEFAULT_TEMPLATE = 'hall-of-fame';

function getTemplate(name) {
  const key = name || DEFAULT_TEMPLATE;
  const template = templates[key];

  if (!template) {
    throw new Error(
      `Unknown template "${key}". Available templates: ${Object.keys(templates).join(', ')}`
    );
  }

  return template;
}

module.exports = { getTemplate, templates, DEFAULT_TEMPLATE };
