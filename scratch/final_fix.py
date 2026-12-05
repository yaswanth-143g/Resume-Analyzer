import codecs
import re

file_path = 'templates/interview.html'

with codecs.open(file_path, 'r', 'utf-8') as f:
    content = f.read()

# Fix clear button logic
pattern = re.compile(r'clearBtn\.onclick\s*=\s*function\s*\(\)\s*\{\s*textarea\.value\s*=\s*\"\";\s*counter\.textContent\s*=\s*\"Characters: 0\";\s*localStorage\.removeItem\(\`\$\{currentCourseKey\}_\$\{idx\}\`\);\s*\};', re.DOTALL)

new_clear = """clearBtn.onclick = function () {
      editor.setValue("", -1);
      counter.textContent = "Lines: 1";
      localStorage.removeItem(`${currentCourseKey}_${idx}`);
    };"""

if pattern.search(content):
    content = pattern.sub(new_clear, content)
    print("Clear button fix applied.")
else:
    print("Clear button pattern not found (already fixed?)")

# Fix CSS if still inside media query
media_query_ace_pattern = re.compile(r'(@media\s*\(max-width:\s*768px\)\s*\{.*?\.quiz-wrapper\s*\{[^}]*\}\s*)(?:\s*\.ace-editor-container\s*\{[^}]*\}\s*)(\}\s*<\/style>)', re.DOTALL)
css_replacement = r'\1\2\n\n    .ace-editor-container {\n      width: 100%;\n      height: 320px;\n      border-radius: 12px;\n      margin-top: 12px;\n      border: 1px solid rgba(255, 255, 255, 0.1);\n      font-size: 15px;\n      position: relative;\n      box-shadow: inset 0 2px 4px rgba(0,0,0,0.3);\n      background: #0f172a;\n    }\n  </style>'

if media_query_ace_pattern.search(content):
    content = media_query_ace_pattern.sub(css_replacement, content)
    print("CSS relocated.")
else:
    print("CSS relocation pattern not found.")

with codecs.open(file_path, 'w', 'utf-8') as f:
    f.write(content)
