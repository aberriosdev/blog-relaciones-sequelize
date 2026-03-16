const sequelize = require("./database");
const Usuario = require("./models/Usuario");
const Publicacion = require("./models/Publicacion");

Usuario.hasMany(Publicacion);
Publicacion.belongsTo(Usuario);

async function main() {
  await sequelize.sync();
  console.log("Base de datos sincronizada");

  const nuevoUsuario = await Usuario.create({
    nombre: "Carlos",
    email: "carlos@example.com"
  });
  console.log("Usuario creado:", nuevoUsuario.toJSON());

  await nuevoUsuario.createPublicacion({
    titulo: "Mi primera publicación",
    contenido: "Este es el contenido de mi post, creado con Sequelize."
  });

  const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
    include: Publicacion
  });
  console.log(JSON.stringify(usuarioConPublicaciones, null, 2));
}

main();