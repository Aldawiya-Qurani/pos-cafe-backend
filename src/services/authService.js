const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config');
const userRepository = require('../repositories/userRepository');

const {
    InvalidInputError,
    ConflictError,
    NotFoundError
} = require('../errors');

// Mengamankan data user agar password tidak ikut dikirim
function toSafeUser(user) {
    if (!user) return null;

    return {
        id: user.id,
        nama: user.nama,
        email: user.email
    };
}

// REGISTER
async function register(nama, email, password) {
    if (!nama || !email || !password || password.length < 6) {
        throw new InvalidInputError(
            'Nama, email, dan password minimal 6 karakter wajib diisi'
        );
    }

    const existing = await userRepository.findByEmail(email);

    if (existing) {
        throw new ConflictError('Email sudah terdaftar');
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await userRepository.create({
        nama,
        email,
        password: hashed
    });

    return toSafeUser(user);
}

// LOGIN
async function login(email, password) {
    if (!email || !password) {
        throw new InvalidInputError('Email dan password wajib diisi');
    }

    const user = await userRepository.findByEmail(email);

    if (!user) {
        throw new InvalidInputError('Email atau password salah');
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        throw new InvalidInputError('Email atau password salah');
    }

    const token = generateToken(user.id);

    return {
        token,
        user: toSafeUser(user)
    };
}

// PROFILE
async function profile(userId) {
    const user = await userRepository.findById(userId);

    if (!user) {
        throw new NotFoundError('User tidak ditemukan');
    }

    return toSafeUser(user);
}

// UPDATE PROFILE
async function updateProfile(userId, nama, email) {
    if (!nama || !email) {
        throw new InvalidInputError(
            'Nama dan email wajib diisi'
        );
    }

    const user = await userRepository.findById(userId);

    if (!user) {
        throw new NotFoundError('User tidak ditemukan');
    }

    const existing = await userRepository.findByEmail(email);

    if (existing && Number(existing.id) !== Number(userId)) {
        throw new ConflictError('Email sudah digunakan');
    }

    const updatedUser = await userRepository.updateProfile(
        userId,
        nama,
        email
    );

    return toSafeUser(updatedUser);
}

// UPDATE PASSWORD
async function updatePassword(userId, passwordLama, passwordBaru) {
    if (!passwordLama || !passwordBaru) {
        throw new InvalidInputError(
            'Password lama dan password baru wajib diisi'
        );
    }

    if (passwordBaru.length < 6) {
        throw new InvalidInputError(
            'Password baru minimal 6 karakter'
        );
    }

    const user = await userRepository.findById(userId);

    if (!user) {
        throw new NotFoundError('User tidak ditemukan');
    }

    if (!user.password) {
        throw new InvalidInputError('Data password user tidak valid');
    }

    const match = await bcrypt.compare(
        passwordLama,
        user.password
    );

    if (!match) {
        throw new InvalidInputError('Password lama salah');
    }

    const hashed = await bcrypt.hash(passwordBaru, 10);

    await userRepository.updatePassword(userId, hashed);

    return {
        message: 'Password berhasil diperbarui'
    };
}

// GENERATE JWT TOKEN
function generateToken(userId) {
    return jwt.sign(
        { sub: userId },
        config.jwtSecret,
        {
            algorithm: 'HS256',
            expiresIn: '24h'
        }
    );
}

module.exports = {
    register,
    login,
    profile,
    updateProfile,
    updatePassword
};
