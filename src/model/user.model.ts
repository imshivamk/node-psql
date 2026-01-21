import { pool } from "../lib/db.js";

// 1. Define the User Interface (matches DB schema)
export interface UserEntity {
    id: number;
    name: string;
    email: string;
}

// 2. Define the Input DTO (Data Transfer Object)
export interface UserDto {
    name: string;
    email: string;
}

// 3. Implementation of the Model Methods
const findAll = async () => {
    const result = await pool.query<UserEntity>(
        "SELECT * FROM users ORDER BY id ASC"
    );
    return result.rows;
};

const findById = async (id: number) => {
    const result = await pool.query<UserEntity>(
        "SELECT * FROM users WHERE id = $1", 
        [id]
    );
    return result.rows[0] || null;
};

const create = async (data: UserDto) => {
    const result = await pool.query<UserEntity>(
        "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
        [data.name, data.email]
    );
    return result.rows[0];
};

const update = async (id: number, data: UserDto) => {
    const result = await pool.query<UserEntity>(
        "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *",
        [data.name, data.email, id]
    );
    return result.rows[0] || null;
};

const remove = async (id: number) => {
    const result = await pool.query<UserEntity>(
        "DELETE FROM users WHERE id = $1 RETURNING *",
        [id]
    );
    return result.rows[0] || null;
};

const User = {
    findAll,
    findById,
    create,
    update,
    remove
};

export default User;
