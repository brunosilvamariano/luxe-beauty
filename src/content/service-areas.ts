/** Abrangência de atendimento informada pelo proprietário. */
export const localAttendance = {
  city: 'Joinville',
  neighborhood: 'Boehmerwald',
  region: 'SC',
  description:
    'Cílios, sobrancelhas e epilação com a Janice no Boehmerwald, para você que está em Joinville e nos bairros próximos.',
} as const;
export const serviceAreas = [
  { id: 'joinville', name: localAttendance.city, type: 'City' },
  { id: 'boehmerwald', name: localAttendance.neighborhood, type: 'Place' },
] as const;
export const serviceAreaNames = serviceAreas.map(({ name }) => name);
