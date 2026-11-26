const namePattern = /^[\p{L}][\p{L}\p{M}' -]*$/u;

export function validateCharacter(values, story) {
  const errors = {};
  const name = String(values.name ?? '').trim().replace(/\s+/g, ' ');
  const age = Number(values.age);
  const minAge = story?.ageRange?.min ?? 16;
  const maxAge = story?.ageRange?.max ?? 21;

  if (!name) {
    errors.name = 'Digite o nome do seu personagem.';
  } else if (name.length < 2) {
    errors.name = 'Use pelo menos 2 caracteres.';
  } else if (name.length > 24) {
    errors.name = 'Use no máximo 24 caracteres.';
  } else if (!namePattern.test(name)) {
    errors.name = 'Use apenas letras, espaços, apóstrofos e hífens.';
  }

  if (values.age === '' || values.age === null || values.age === undefined) {
    errors.age = 'Informe a idade.';
  } else if (!Number.isInteger(age)) {
    errors.age = 'A idade deve ser um número inteiro.';
  } else if (age < minAge || age > maxAge) {
    errors.age = `Para esta história, a idade deve estar entre ${minAge} e ${maxAge} anos.`;
  }

  if (!values.originId || !story.origins.some((origin) => origin.id === values.originId)) {
    errors.origin = 'Escolha uma origem.';
  }

  const validTraits = (values.traitIds ?? []).filter((id) =>
    story.traits.some((trait) => trait.id === id),
  );

  if (validTraits.length !== 2) {
    errors.traits = 'Escolha exatamente 2 traços.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized: {
      ...values,
      name,
      age,
      traitIds: validTraits,
    },
  };
}
