import re
import subprocess
import sys
import tempfile
import os

def apply_diffs(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find all content formatted as a diff code block
    diff_pattern = re.compile(r'```diff\n(.*?)```', re.DOTALL)
    diffs = diff_pattern.findall(content)

    if not diffs:
        print("No diff blocks found in the provided file.")
        return

    for i, diff_content in enumerate(diffs):
        print(f"\n--- Applying Diff #{i+1} ---")
        
        # Save the diff to a temporary patch file
        with tempfile.NamedTemporaryFile(mode='w', suffix='.patch', delete=False) as f:
            f.write(diff_content)
            temp_patch = f.name

        try:
            # Run the patch command. 
            # -p0 is used because the AI typically provides absolute file paths.
            result = subprocess.run(['patch', '-p0', '--force', '-i', temp_patch], capture_output=True, text=True)
            if result.returncode == 0:
                print(f"Success:\n{result.stdout.strip()}")
            else:
                print(f"Failed to apply patch:\n{result.stderr.strip() or result.stdout.strip()}")
        except FileNotFoundError:
            print("Error: 'patch' command not found. If on Windows, ensure Git Bash is in your PATH.")
        finally:
            os.remove(temp_patch)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python apply_diffs.py <ai_response.txt>")
        sys.exit(1)
    
    apply_diffs(sys.argv[1])