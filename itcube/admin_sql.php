<?php
$db = new SQLite3(__DIR__ . '/itcube.db');
$result = null;
$error = null;
$sql = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['sql'])) {
    $sql = trim($_POST['sql']);
    if (!empty($sql)) {
        try {
            $isSelect = preg_match('/^\s*SELECT/i', $sql);
            if ($isSelect) {
                $result = $db->query($sql);
            } else {
                $db->exec($sql);
                $changes = $db->changes();
                $result = ["success" => true, "changes" => $changes];
            }
        } catch (Exception $e) {
            $error = $e->getMessage();
        }
    }
}

$tables = $db->query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SQL Консоль — IT-Куб</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: #1e1e2e; color: #e2e8f0; }
        .header {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            padding: 16px 24px;
            position: sticky;
            top: 0;
            z-index: 100;
        }
        .header-inner {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 22px;
            font-weight: 700;
            color: white;
        }
        .logo i { font-size: 28px; }
        .nav a {
            color: white;
            text-decoration: none;
            margin-left: 24px;
            font-weight: 500;
        }
        .btn-outline {
            border: 2px solid white;
            background: transparent;
            color: white;
            padding: 8px 20px;
            border-radius: 30px;
            text-decoration: none;
            font-weight: 500;
        }
        .container { max-width: 1400px; margin: 0 auto; padding: 24px; }
        .sql-editor {
            background: #2d2d3d;
            border-radius: 16px;
            padding: 20px;
            margin-bottom: 24px;
        }
        .sql-editor h2 { color: #10b981; margin-bottom: 16px; font-size: 18px; }
        textarea {
            width: 100%;
            height: 200px;
            background: #1e1e2e;
            color: #e2e8f0;
            border: 1px solid #3d3d4d;
            border-radius: 12px;
            padding: 16px;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            resize: vertical;
        }
        textarea:focus { outline: none; border-color: #667eea; }
        .button-group {
            display: flex;
            gap: 12px;
            margin-top: 16px;
            flex-wrap: wrap;
        }
        .btn-run {
            background: #10b981;
            color: white;
            border: none;
            padding: 10px 24px;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .btn-run:hover { background: #059669; }
        .btn-clear {
            background: #ef4444;
            color: white;
            border: none;
            padding: 10px 24px;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 600;
        }
        .btn-clear:hover { background: #dc2626; }
        .result {
            background: #2d2d3d;
            border-radius: 16px;
            padding: 20px;
            margin-bottom: 24px;
            overflow-x: auto;
        }
        .result h3 { color: #10b981; margin-bottom: 16px; }
        .result-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
        }
        .result-table th {
            background: #1e3c72;
            color: white;
            padding: 10px 12px;
            text-align: left;
        }
        .result-table td {
            padding: 8px 12px;
            border-bottom: 1px solid #3d3d4d;
        }
        .result-table tr:hover td { background: #3d3d4d; }
        .error {
            background: #7f1a1a;
            color: #fca5a5;
            padding: 16px;
            border-radius: 12px;
            margin-bottom: 20px;
        }
        .tables-list {
            background: #2d2d3d;
            border-radius: 16px;
            padding: 16px;
            margin-top: 20px;
        }
        .tables-list h3 { color: #fbbf24; margin-bottom: 12px; font-size: 16px; }
        .tables-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }
        .table-badge {
            background: #1e3c72;
            color: white;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 12px;
            cursor: pointer;
        }
        .table-badge:hover {
            background: #667eea;
            transform: scale(1.02);
        }
        .status {
            background: #1e1e2e;
            padding: 8px 16px;
            border-radius: 8px;
            margin-bottom: 16px;
            font-size: 13px;
            color: #9ca3af;
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="header-inner">