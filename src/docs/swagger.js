
// Dokumentasi OpenAPI untuk modul User POS Cafe.
// Mencakup autentikasi dan pengelolaan profil pengguna.

function jsonBody(properties) {
  return {
    required: true,
    content: {
      'application/json': {
        schema: {
          type: 'object',
          required: Object.keys(properties),
          properties,
        },
      },
    },
  };
}

// Contoh respons sukses
function sukses(description, data) {
  return {
    description,
    content: {
      'application/json': {
        example: { data },
      },
    },
  };
}

// Contoh respons gagal
function gagal(message, code) {
  return {
    description: message,
    content: {
      'application/json': {
        example: {
          error: { message, code },
        },
      },
    },
  };
}

// Properti User POS Cafe
const nama = {
  type: 'string',
  maxLength: 100,
  example: 'Aldaw',
};

const email = {
  type: 'string',
  format: 'email',
  maxLength: 150,
  example: 'aldaw@gmail.com',
};

const password = {
  type: 'string',
  format: 'password',
  minLength: 6,
  example: 'rahasia123',
};

// Contoh data user
const user = {
  id: 1,
  nama: 'Aldaw',
  email: 'aldaw@gmail.com',
  created_at: '2026-11-27T08:00:00.000Z',
};

// Autentikasi JWT
const butuhToken = [{ bearerAuth: [] }];

const tokenSalah = gagal(
  'Token tidak valid atau sudah kedaluwarsa',
  'UNAUTHORIZED'
);

module.exports = {
  openapi: '3.0.3',

  info: {
    title: 'POS Cafe API',
    version: '1.0.0',
    description:
      'REST API untuk aplikasi Point of Sale Cafe. ' +
      'Menyediakan autentikasi pengguna dan pengelolaan profil. ' +
      'Gunakan token JWT untuk mengakses endpoint yang membutuhkan autentikasi.',
  },

  servers: [
    {
      url: '/api',
      description: 'POS Cafe API Server',
    },
  ],

  tags: [
    {
      name: 'Auth',
      description: 'Registrasi dan login pengguna POS Cafe',
    },
    {
      name: 'Profil',
      description: 'Pengelolaan profil pengguna yang sedang login',
    },
  ],

  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },

  paths: {
    // REGISTER
    '/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Registrasi akun pengguna baru',
        description: 'Membuat akun baru untuk mengakses aplikasi POS Cafe.',
        requestBody: jsonBody({
          nama,
          email,
          password,
        }),
        responses: {
          201: sukses('Registrasi berhasil', user),

          400: gagal(
            'Nama, email, dan password wajib diisi',
            'BAD_REQUEST'
          ),

          409: gagal(
            'Email sudah terdaftar',
            'CONFLICT'
          ),
        },
      },
    },

    // LOGIN
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login pengguna POS Cafe',
        description:
          'Login menggunakan email dan password untuk mendapatkan JWT.',
        requestBody: jsonBody({
          email,
          password,
        }),
        responses: {
          200: sukses('Login berhasil', {
            token: 'eyJhbGciOiJIUzI1NiIs...',
            user,
          }),

          401: gagal(
            'Email atau password salah',
            'UNAUTHORIZED'
          ),

          429: gagal(
            'Terlalu banyak percobaan login',
            'TOO_MANY_REQUESTS'
          ),
        },
      },
    },

    // MELIHAT PROFIL
    '/profile': {
      get: {
        tags: ['Profil'],
        summary: 'Melihat profil pengguna',
        description: 'Mengambil data profil berdasarkan JWT pengguna.',
        security: butuhToken,

        responses: {
          200: sukses('Data profil berhasil ditemukan', user),

          401: tokenSalah,
        },
      },

      // UPDATE PROFIL
      put: {
        tags: ['Profil'],
        summary: 'Mengubah profil pengguna',
        description: 'Memperbarui nama dan email pengguna.',
        security: butuhToken,

        requestBody: jsonBody({
          nama,
          email,
        }),

        responses: {
          200: sukses('Profil berhasil diperbarui', {
            message: 'Profil berhasil diperbarui',
          }),

          400: gagal(
            'Nama dan email wajib diisi',
            'BAD_REQUEST'
          ),

          401: tokenSalah,

          409: gagal(
            'Email sudah digunakan pengguna lain',
            'CONFLICT'
          ),
        },
      },
    },

    // UPDATE PASSWORD
    '/profile/password': {
      put: {
        tags: ['Profil'],
        summary: 'Mengubah password pengguna',
        security: butuhToken,

        requestBody: jsonBody({
          password_lama: password,

          password_baru: {
            ...password,
            example: 'passwordbaru123',
          },
        }),

        responses: {
          200: sukses('Password berhasil diperbarui', {
            message: 'Password berhasil diperbarui',
          }),

          400: gagal(
            'Password lama salah atau password baru tidak valid',
            'BAD_REQUEST'
          ),

          401: tokenSalah,
        },
      },
    },
  },
};
