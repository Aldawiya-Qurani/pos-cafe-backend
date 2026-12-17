const createRepository = (model, include = undefined) => ({
    findAll: () =>
        model.findMany({ include }),

    findById: (idField, id) =>
        model.findUnique({
            where: { [idField]: Number(id) },
            include
        }),

    create: (data) =>
        model.create({ data }),

    update: (idField, id, data) =>
        model.update({
            where: { [idField]: Number(id) },
            data
        }),

    delete: (idField, id) =>
        model.delete({
            where: { [idField]: Number(id) }
        })
});

module.exports = createRepository;
