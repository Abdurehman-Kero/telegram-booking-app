import pool from "../database/db.js";

// Get all services

export async function getAllServices() {
  const [rows] = await pool.query(
    `
            SELECT *
            FROM services
            ORDER BY created_at DESC
            `,
  );

  return rows;
}

// Create service

export async function createService(data) {
  const { name, description, price, duration_minutes } = data;

  const [result] = await pool.query(
    `
            INSERT INTO services
            (
                name,
                description,
                price,
                duration_minutes
            )

            VALUES (?, ?, ?, ?)

            `,

    [name, description, price, duration_minutes],
  );

  return result.insertId;
}

// Update service

export async function updateService(id, data) {
  const { name, description, price, duration_minutes } = data;

  await pool.query(
    `
        UPDATE services

        SET

        name=?,
        description=?,
        price=?,
        duration_minutes=?

        WHERE id=?

        `,

    [name, description, price, duration_minutes, id],
  );
}

// Delete service

export async function deleteService(id) {
  await pool.query(
    `
        DELETE FROM services
        WHERE id=?
        `,

    [id],
  );
}
