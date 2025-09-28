CREATE DATABASE IF NOT EXISTS starlibrary;
USE starlibrary;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS books (
  id INT PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  author VARCHAR(200),
  year SMALLINT,
  category ENUM('novel','comic','guide','fan') DEFAULT 'novel',
  cover_url VARCHAR(1024),
  description TEXT,
  copies INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  book_id INT NOT NULL,
  reserved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('active','cancelled','collected') DEFAULT 'active',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS characters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(180) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS book_characters (
  book_id INT NOT NULL,
  character_id INT NOT NULL,
  PRIMARY KEY (book_id, character_id),
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO books (id, title, author, year, category, cover_url, description, copies) VALUES
(1,'Heir to the Empire','Timothy Zahn',1991,'novel','https://upload.wikimedia.org/wikipedia/en/2/29/Heir_to_the_Empire.jpg','Primera novela de la trilogía de Zahn que retoma la saga tras El Retorno del Jedi.',3),
(2,'Thrawn','Timothy Zahn',2017,'novel','https://upload.wikimedia.org/wikipedia/en/4/44/StarWarsThrawn.jpg','Biografía ficcional del Gran Almirante Thrawn.',2),
(3,'Light of the Jedi','Charles Soule',2021,'novel','https://upload.wikimedia.org/wikipedia/en/3/35/Light_of_the_Jedi.jpg','Inicio de la era The High Republic.',4),
(4,'Vader - Dark Visions','Dennis Hopeless',2021,'comic','https://cdn.marvel.com/comics/variants/2/25/62f26f59b8149.jpg','Historias centradas en Darth Vader.',1),
(5,'The Art of The Force Awakens','Phil Szostak',2015,'guide','https://upload.wikimedia.org/wikipedia/en/3/3b/The_Art_of_Star_Wars_The_Force_Awakens.jpg','Arte conceptual de la película.',2),
(6,'Star Wars Encyclopedia','Stephen J. Sansweet',2012,'guide','https://images-na.ssl-images-amazon.com/images/I/51X1nq2zQPL._SX331_BO1,204,203,200_.jpg','Enciclopedia de personajes y naves.',5),
(7,'Star Wars Adventures','IDW Publishing',2017,'comic','https://m.media-amazon.com/images/I/61m+QWlZQbL.jpg','Colección de cómics.',3),
(8,'From a Certain Point of View','Various',2017,'fan','https://upload.wikimedia.org/wikipedia/en/6/6f/From_a_Certain_Point_of_View.jpg','Antología de relatos.',2),
(9,'Bloodline','Claudia Gray',2016,'novel','https://upload.wikimedia.org/wikipedia/en/7/7f/Bloodline_%28novel%29.jpg','Novela centrada en Leia Organa.',2),
(10,'Star Wars Visual Dictionary','Rian Johnson',2019,'guide','https://images-na.ssl-images-amazon.com/images/I/51kq0d6nK6L._SX386_BO1,204,203,200_.jpg','Guía visual con despieces.',3);

INSERT INTO users (name, email) VALUES
('Bian Ramírez','bian3307@gmail.com'),
('Usuario Demo','demo@starlibrary.test');

INSERT INTO reservations (user_id, book_id) VALUES
(1, 1),
(2, 6);

INSERT INTO characters (name) VALUES
('Luke Skywalker'),
('Darth Vader'),
('Leia Organa'),
('Han Solo'),
('Thrawn');

INSERT INTO book_characters (book_id, character_id) VALUES
(1, 1), 
(1, 5), 
(2, 5), 
(9, 3); 
