# Let's check if there are any references to home.html in the files
print("Checking for home.html references in index.html:")
if 'home.html' in index_content:
    # Find and display lines containing home.html
    lines = index_content.split('\n')
    for i, line in enumerate(lines):
        if 'home.html' in line:
            print(f"Line {i+1}: {line.strip()}")
else:
    print("No home.html references found in index.html")

print("\nChecking for home.html references in login.html:")
if 'home.html' in login_content:
    # Find and display lines containing home.html
    lines = login_content.split('\n')
    for i, line in enumerate(lines):
        if 'home.html' in line:
            print(f"Line {i+1}: {line.strip()}")
else:
    print("No home.html references found in login.html")

print("\nAnalyzing the structure of both files...")
print("Index.html contains keywords:", 'video' in index_content.lower(), 'discussion' in index_content.lower())
print("Login.html contains keywords:", 'login' in login_content.lower(), 'register' in login_content.lower())