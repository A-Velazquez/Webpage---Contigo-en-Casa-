const mongoose = require('mongoose');
const { cargarEnv } = require('../src/config');

cargarEnv();

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Falta MONGODB_URI en .env o en el entorno');

  await mongoose.connect(uri);
  console.log('Conectado a MongoDB');

  const schema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    createdAt: { type: Date, default: Date.now }
  });

  // Evita recompilar el modelo si corres el script varias veces
  const User = mongoose.models.User || mongoose.model('User', schema);

  const email = `test_${Date.now()}@example.com`;
  const user = await User.create({
    nombre: `test_${Date.now()}`,
    email,
    password: 'secreto123'
  });

  console.log('Usuario creado:', { id: user._id.toString(), nombre: user.nombre, email: user.email });
  await mongoose.disconnect();
  console.log('Desconectado');
}

main().catch((err) => {
  console.error('Error en prueba:', err);
  process.exit(1);
});
