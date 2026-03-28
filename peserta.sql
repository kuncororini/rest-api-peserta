CREATE TABLE IF NOT EXISTS peserta (
    id_peserta      SERIAL PRIMARY KEY,
    nama            VARCHAR(100) NOT NULL,
    email           VARCHAR(150) NOT NULL UNIQUE,
    nomor_telepon   VARCHAR(20),
    asal_instansi   VARCHAR(150),
    tanggal_daftar  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);