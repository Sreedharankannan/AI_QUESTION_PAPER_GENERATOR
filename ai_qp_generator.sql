-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 15, 2025 at 06:09 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ai_qp_generator`
--

-- --------------------------------------------------------

--
-- Table structure for table `generated_questions`
--

CREATE TABLE `generated_questions` (
  `id` int(11) NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `original_file` varchar(255) DEFAULT NULL,
  `question_type` varchar(50) DEFAULT NULL,
  `num_questions` int(11) DEFAULT NULL,
  `pdf_file` varchar(255) DEFAULT NULL,
  `generated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `uploaded_documents`
--

CREATE TABLE `uploaded_documents` (
  `id` int(11) NOT NULL,
  `filename` varchar(255) DEFAULT NULL,
  `filepath` text DEFAULT NULL,
  `extracted_path` text DEFAULT NULL,
  `uploaded_at` datetime DEFAULT NULL,
  `model_filename` varchar(255) DEFAULT NULL,
  `model_filepath` text DEFAULT NULL,
  `model_extracted_path` text DEFAULT NULL,
  `extracted_content` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `uploaded_documents`
--

INSERT INTO `uploaded_documents` (`id`, `filename`, `filepath`, `extracted_path`, `uploaded_at`, `model_filename`, `model_filepath`, `model_extracted_path`, `extracted_content`) VALUES
(1, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(2, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(3, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(4, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(5, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(6, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(7, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(8, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(9, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(10, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(11, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(12, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(13, 'Unit_2.docx.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_2.docx.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_2.docx_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(14, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(15, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(16, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(17, 'wt_question.docx', 'E:\\AI_question_paper_generator\\backend\\uploads\\wt_question.docx', 'E:\\AI_question_paper_generator\\backend\\extracted\\wt_question_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(18, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(19, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(20, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(21, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(22, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(23, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(24, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(25, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(26, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(27, 'wt_question.docx', 'E:\\AI_question_paper_generator\\backend\\uploads\\wt_question.docx', 'E:\\AI_question_paper_generator\\backend\\extracted\\wt_question_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(28, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(29, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(30, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(31, 'wt_question.docx', 'E:\\AI_question_paper_generator\\Backend\\uploads\\wt_question.docx', 'E:\\AI_question_paper_generator\\Backend\\extracted\\wt_question_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(32, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(33, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(34, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL),
(35, 'Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\uploads\\Unit_1_ML_NOTES.pdf', 'E:\\AI_question_paper_generator\\Backend\\extracted\\Unit_1_ML_NOTES_extracted.txt', NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`, `created_at`) VALUES
(1, 'sridhar', 'sridhar1234@gmail.com', '$2b$12$Ap67PetPn491.ASQDVrnHucT2KtWxM8iMScjmSBnB1eFRm0z0NpW6', '2025-05-17 10:00:21'),
(2, 'sreedharan', 'sreedharan2004@gmail.com', '$2b$12$n203XseTDkzzcMAQK1lAQuCCXbJ2DKrpubEvp8nEYafU.OjnLQDjq', '2025-05-18 02:54:06'),
(3, 'vetrivel', 'vetrivel8742@gmail.com', '$2b$12$XAtJ58/YK5DtkTSkfOQlneoFifmHuQZs0t4bUgrJ9gp7cASdgHxFG', '2025-05-28 16:32:02');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `generated_questions`
--
ALTER TABLE `generated_questions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `uploaded_documents`
--
ALTER TABLE `uploaded_documents`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `generated_questions`
--
ALTER TABLE `generated_questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `uploaded_documents`
--
ALTER TABLE `uploaded_documents`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
