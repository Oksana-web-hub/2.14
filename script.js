'use strict';

const numberOfFilms = +prompt('Скільки фільмів ви переглянули?');

const personalMovieDB = {
    count: numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false
}


const lastMovie1 = prompt('Один з останніх переглянутих фільмів?',  '');
const grade1 = +prompt('Як його оцінете?');
const lastMovie2 = prompt('Один з останніх переглянутих фільмів?', '');
const grade2 = +prompt('Як його оцінете?');

personalMovieDB.movies[lastMovie1] = grade1;
personalMovieDB.movies[lastMovie2] = grade2;

console.log(personalMovieDB);