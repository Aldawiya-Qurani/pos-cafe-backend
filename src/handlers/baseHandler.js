
const createHandler = (service) => ({
    getAll: async (req, res, next) => {
        try {
            const data = await service.getAll();

            res.status(200).json({
                success: true,
                message: 'Berhasil mengambil data',
                data
            });
        } catch (error) {
            next(error);
        }
    },

    getById: async (req, res, next) => {
        try {
            const data = await service.getById(req.params.id);

            res.status(200).json({
                success: true,
                data
            });
        } catch (error) {
            next(error);
        }
    },

    create: async (req, res, next) => {
        try {
            const data = await service.create(req.body);

            res.status(201).json({
                success: true,
                message: 'Berhasil menambahkan data',
                data
            });
        } catch (error) {
            next(error);
        }
    },

    update: async (req, res, next) => {
        try {
            const data = await service.update(
                req.params.id,
                req.body
            );

            res.status(200).json({
                success: true,
                message: 'Berhasil mengubah data',
                data
            });
        } catch (error) {
            next(error);
        }
    },

    delete: async (req, res, next) => {
        try {
            await service.delete(req.params.id);

            res.status(200).json({
                success: true,
                message: 'Berhasil menghapus data'
            });
        } catch (error) {
            next(error);
        }
    }
});

module.exports = createHandler;
