function isText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateProfile(req, res, next) {
  const { name, email, title, bio, skills = [] } = req.body || {};

  const required = { Name: name, Email: email, Title: title, Bio: bio };
  for (const [field, value] of Object.entries(required)) {
    if (!isText(value)) {
      return res.status(400).json({ error: field + ' is required' });
    }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (!Array.isArray(skills) || !skills.every(isText)) {
    return res.status(400).json({ error: 'Skills must be an array of non-empty strings' });
  }

  req.profile = {
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim(),
    skills: skills.map(skill => skill.trim())
  };
  next();
}

module.exports = validateProfile;
