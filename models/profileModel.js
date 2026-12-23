const profiles = [];
let nextId = 1;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find(profile => profile.id === id);
}

function create(data) {
  const profile = { id: nextId++, ...data };
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);
  if (!profile) return null;

  Object.assign(profile, data);
  return profile;
}

function remove(id) {
  const index = profiles.findIndex(profile => profile.id === id);
  if (index === -1) return false;

  profiles.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
