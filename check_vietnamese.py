import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

def get_chinese_matches(text):
    pattern = re.compile(r'[\u4e00-\u9fff\u3400-\u4dbf]')
    
    # Strip single line comments for basic check
    # This won't handle cases where // is inside a string, but it's a good heuristic.
    idx = text.find('//')
    if idx != -1:
        text = text[:idx]
        
    return bool(pattern.search(text))

root_dir = r"C:\Users\ADMIN\Downloads\HTYQ-main\HTYQ-main"
js_files = []
for dirpath, _, filenames in os.walk(root_dir):
    for f in filenames:
        if f.endswith('.js') or f.endswith('.json') or f.endswith('.css') or f.endswith('.md'):
            js_files.append(os.path.join(dirpath, f))

found = False
for file_path in js_files:
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
            for i, line in enumerate(lines):
                if get_chinese_matches(line):
                    print(f"File: {os.path.relpath(file_path, root_dir)} | Line {i+1}: {line.strip()}")
                    found = True
    except Exception as e:
        print(f"Error reading {file_path}: {e}")

if not found:
    print("No Chinese characters found in non-comment code!")
