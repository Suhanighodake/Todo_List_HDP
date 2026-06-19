import * as schema from '../src/db/schema'
import { reset, seed } from 'drizzle-seed'
import {db, pool } from '../src/db/db'
import { drizzle } from "drizzle-orm/mysql2";

export const seedDb = async() => {
    await reset(db, schema);

    await seed(db, schema).refine((funcs) => ({
        userTable: {
            columns: {
                age: funcs.int({minValue:0, maxValue: 120})
            },
            count: 10,
            with: {
                todosTable: 10
            }
        },
        todosTable: {
            columns: {
                title: funcs.valuesFromArray({
                    values: [
                        'Buy groceries',
                        'Walk the dog',
                        'Read a book',
                        'Write some code',
                        'Go for a run'
                    ]
                }),
                description: funcs.valuesFromArray({
                    values: [
                        'very carefully', 
                        'very focused',
                        'remember to stretch',
                        'keep things clean'
                    ]
                })
            }
        }
    }))
}

seedDb()
  .then(() => {
    console.log('Database seed successfully');
    return pool.end();
})
.catch((err) =>{
    console.log(err);
    return pool.end()
})
