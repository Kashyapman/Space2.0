# Let's try to read the attached files directly
try:
    with open('index.html', 'r', encoding='utf-8') as f:
        index_content = f.read()
    print("Index.html content length:", len(index_content))
    print("First 500 characters of index.html:")
    print(index_content[:500])
    print("\n" + "="*50 + "\n")
except Exception as e:
    print(f"Error reading index.html: {e}")

try:
    with open('login.html', 'r', encoding='utf-8') as f:
        login_content = f.read()
    print("Login.html content length:", len(login_content))
    print("First 500 characters of login.html:")
    print(login_content[:500])
except Exception as e:
    print(f"Error reading login.html: {e}")