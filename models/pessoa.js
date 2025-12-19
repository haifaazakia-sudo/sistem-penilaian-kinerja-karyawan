module.exports = (sequelize, DataTypes) => {
  const Pessoa = sequelize.define('Pessoa', {
    nama: DataTypes.STRING,
    kewarganegaraan: DataTypes.STRING,
    jabatan: DataTypes.STRING,
    kehadiran: DataTypes.INTEGER,
    produktivitas: DataTypes.INTEGER,
    skor: DataTypes.INTEGER,
    kategori: DataTypes.STRING
  })

  return Pessoa
}