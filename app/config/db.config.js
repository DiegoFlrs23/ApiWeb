module.exports = {
  HOST: "ep-still-term-aetyrosg-pooler.c-2.us-east-2.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_lzhZ8vUJ4AuR", // ⚠️ Reemplaza con tu contraseña real
  DB: "neondb",
  dialect: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: true // Puedes poner true si tienes certificados válidos
    }
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
