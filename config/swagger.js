const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Paratope API: Immunology Knowledge Management System',
    version: '1.0.0',
    description:
      'REST API backend untuk pengelolaan pengetahuan imunologi (Sel Imun, Antibodi, Antigen, Mekanisme Imun, Referensi Ilmiah, dan Bookmark).',
  },
  servers: [
    {
      url: 'https://0176-paratope-pws.vercel.app',
      description: 'Production (Vercel)',
    },
    {
      url: 'http://localhost:3000',
      description: 'Local Development',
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
  security: [{ bearerAuth: [] }],
  paths: {
    // 1. AUTH
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Registrasi user baru',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nama', 'email', 'password'],
                properties: {
                  nama: { type: 'string', example: 'Restu Chandra' },
                  email: { type: 'string', example: 'restu@example.com' },
                  password: { type: 'string', example: 'password123' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Registrasi berhasil' },
          400: { description: 'Validasi gagal' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login user / admin',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'admin@paratope.com' },
                  password: { type: 'string', example: 'admin123' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Login berhasil (mengembalikan accessToken & refreshToken)' },
          401: { description: 'Kredensial salah' },
        },
      },
    },
    '/api/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Perbarui access token menggunakan refresh token',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['refreshToken'],
                properties: {
                  refreshToken: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Access token baru berhasil dibuat' },
          401: { description: 'Refresh token tidak valid' },
        },
      },
    },
    '/api/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Logout user yang sedang login',
        responses: {
          200: { description: 'Logout berhasil' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/auth/profil': {
      get: {
        tags: ['Auth'],
        summary: 'Ambil profil user yang sedang login',
        responses: {
          200: { description: 'Data profil user' },
          401: { description: 'Unauthorized' },
        },
      },
    },

    // 2. IMMUNE CELLS
    '/api/immune-cells': {
      get: {
        tags: ['Immune Cells'],
        summary: 'Ambil semua sel imun',
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      post: {
        tags: ['Immune Cells'],
        summary: 'Tambah sel imun (Admin)',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 201: { description: 'Created' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/immune-cells/{id}': {
      get: {
        tags: ['Immune Cells'],
        summary: 'Detail sel imun',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'OK' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['Immune Cells'],
        summary: 'Update sel imun (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 200: { description: 'Updated' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['Immune Cells'],
        summary: 'Hapus sel imun (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Deleted' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/immune-cells/{id}/image': {
      get: {
        tags: ['Immune Cells'],
        summary: 'Tampilkan gambar sel imun',
        security: [],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'File gambar' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['Immune Cells'],
        summary: 'Upload/ganti gambar sel imun (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  image: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Gambar berhasil diunggah' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['Immune Cells'],
        summary: 'Hapus gambar sel imun (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Gambar berhasil dihapus' }, 403: { description: 'Forbidden' } },
      },
    },

    // 3. ANTIBODIES
    '/api/antibodies': {
      get: {
        tags: ['Antibodies'],
        summary: 'Ambil semua antibodi',
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      post: {
        tags: ['Antibodies'],
        summary: 'Tambah antibodi (Admin)',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 201: { description: 'Created' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/antibodies/{id}': {
      get: {
        tags: ['Antibodies'],
        summary: 'Detail antibodi',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'OK' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['Antibodies'],
        summary: 'Update antibodi (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 200: { description: 'Updated' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['Antibodies'],
        summary: 'Hapus antibodi (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Deleted' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/antibodies/{id}/antigens': {
      put: {
        tags: ['Antibodies'],
        summary: 'Atur relasi antigen pada antibodi (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  antigenIds: { type: 'array', items: { type: 'integer' }, example: [1, 2] },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Relasi antigen diperbarui' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/antibodies/{id}/image': {
      get: {
        tags: ['Antibodies'],
        summary: 'Tampilkan gambar antibodi',
        security: [],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'File gambar' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['Antibodies'],
        summary: 'Upload/ganti gambar antibodi (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  image: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'Gambar berhasil diunggah' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['Antibodies'],
        summary: 'Hapus gambar antibodi (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Gambar berhasil dihapus' }, 403: { description: 'Forbidden' } },
      },
    },

    // 4. ANTIGENS
    '/api/antigens': {
      get: {
        tags: ['Antigens'],
        summary: 'Ambil semua antigen',
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      post: {
        tags: ['Antigens'],
        summary: 'Tambah antigen (Admin)',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 201: { description: 'Created' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/antigens/{id}': {
      get: {
        tags: ['Antigens'],
        summary: 'Detail antigen',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'OK' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['Antigens'],
        summary: 'Update antigen (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 200: { description: 'Updated' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['Antigens'],
        summary: 'Hapus antigen (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Deleted' }, 403: { description: 'Forbidden' } },
      },
    },

    // 5. REFERENCES
    '/api/references': {
      get: {
        tags: ['References'],
        summary: 'Ambil semua referensi ilmiah',
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      post: {
        tags: ['References'],
        summary: 'Tambah referensi ilmiah (Admin)',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 201: { description: 'Created' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/references/{id}': {
      get: {
        tags: ['References'],
        summary: 'Detail referensi ilmiah',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'OK' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['References'],
        summary: 'Update referensi ilmiah (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 200: { description: 'Updated' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['References'],
        summary: 'Hapus referensi ilmiah (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Deleted' }, 403: { description: 'Forbidden' } },
      },
    },

    // 6. MECHANISMS
    '/api/mechanisms': {
      get: {
        tags: ['Mechanisms'],
        summary: 'Ambil semua mekanisme imun',
        parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      post: {
        tags: ['Mechanisms'],
        summary: 'Tambah mekanisme imun (Admin)',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 201: { description: 'Created' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/mechanisms/{id}': {
      get: {
        tags: ['Mechanisms'],
        summary: 'Detail mekanisme imun',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'OK' }, 404: { description: 'Not Found' } },
      },
      put: {
        tags: ['Mechanisms'],
        summary: 'Update mekanisme imun (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 200: { description: 'Updated' }, 403: { description: 'Forbidden' } },
      },
      delete: {
        tags: ['Mechanisms'],
        summary: 'Hapus mekanisme imun (Admin)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Deleted' }, 403: { description: 'Forbidden' } },
      },
    },

    // 7. BOOKMARKS
    '/api/bookmarks': {
      get: {
        tags: ['Bookmarks'],
        summary: 'Ambil semua bookmark user yang login',
        responses: { 200: { description: 'OK' } },
      },
      post: {
        tags: ['Bookmarks'],
        summary: 'Tambah bookmark',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object' } } },
        },
        responses: { 201: { description: 'Created' } },
      },
    },
    '/api/bookmarks/{id}': {
      delete: {
        tags: ['Bookmarks'],
        summary: 'Hapus bookmark',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Deleted' }, 404: { description: 'Not Found' } },
      },
    },
  },
};

module.exports = swaggerSpec;