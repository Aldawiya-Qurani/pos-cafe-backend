const createService = (repository, idField) => {
    const getById = async (id) => {
        const data = await repository.findById(idField, id);

        if (!data) {
            const error = new Error('Data tidak ditemukan');
            error.statusCode = 404;
            throw error;
        }

        return data;
    };

    return {
        getAll: () => repository.findAll(),
        getById,
        create: (data) => repository.create(data),

        update: async (id, data) => {
            await getById(id);
            return repository.update(idField, id, data);
        },

        delete: async (id) => {
            await getById(id);
            return repository.delete(idField, id);
        }
    };
};

module.exports = createService;