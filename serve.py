"""开发服务器：禁用缓存 + 可选局域网访问 + 基础防护。

比 `python -m http.server` 多四件事：
  1. 不发缓存头（否则 file:// 那套缓存坑会换成 http:// 再来一遍）
  2. 可选 --lan 绑定 0.0.0.0，让同一个校园网里的手机/同学直接访问
  3. 挡住不该被看到的东西：.git（全部提交历史）、隐藏文件、.md/.py/.zip 等
  4. 关掉目录列表；可选 --auth 加一道临时口令

用法：
  python serve.py                        # 127.0.0.1:8080，仅本机
  python serve.py 8081                   # 换端口
  python serve.py 8080 --lan             # 局域网可访问，启动后打印内网 IP
  python serve.py 8080 --lan --auth me:1234   # 再加一道口令（浏览器会弹登录框）
"""

import base64
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote

# 这些后缀一律不通过 HTTP 提供：源码、文档、压缩包、证书、日志。
# 页面本身不需要它们；被同网段的人拉走却很容易。
BLOCK_EXT = (
    ".md", ".py", ".pyc", ".zip", ".log",
    ".pem", ".key", ".env", ".bak", ".sql",
)


def blocked(path):
    """路径是否该被拒绝。

    重点是 .git：它装着全部提交历史与远端地址，一旦整目录可浏览，
    等于把项目底裤发出去（`git log` 里的邮箱、以前的密钥都可能在里头）。
    隐藏文件（以 . 开头）一律挡掉，顺带解决 .gitignore / .env 这类。
    """
    clean = unquote(path.split("?", 1)[0]).replace("\\", "/")
    for seg in clean.split("/"):
        if seg.startswith(".") and seg not in (".", ".."):
            return True
    return clean.lower().endswith(BLOCK_EXT)


class Handler(SimpleHTTPRequestHandler):
    auth = None  # "user:pass"，None 表示不校验

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        # 演示用：不许别人把你的页面嵌进 iframe 里冒充
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stdout.write("  " + (fmt % args) + "\n")

    def _authorized(self):
        if not self.auth:
            return True
        raw = self.headers.get("Authorization", "")
        if not raw.startswith("Basic "):
            return False
        try:
            pair = base64.b64decode(raw[6:]).decode("utf-8")
        except (ValueError, UnicodeDecodeError):
            return False
        return pair == self.auth

    def _need_auth(self):
        self.send_response(401)
        self.send_header("WWW-Authenticate", 'Basic realm="Echo preview"')
        self.send_header("Content-Length", "0")
        self.end_headers()

    def _guard(self):
        """返回 True 表示已经拦下，调用方直接 return。"""
        if not self._authorized():
            self._need_auth()
            return True
        if blocked(self.path):
            self.send_error(403, "Not served")
            return True
        return False

    def do_GET(self):
        if not self._guard():
            super().do_GET()

    def do_HEAD(self):
        if not self._guard():
            super().do_HEAD()

    def list_directory(self, path):
        """关掉目录列表。默认实现会把整个目录的文件名摊开给任何人看。"""
        self.send_error(403, "Directory listing disabled")
        return None


def lan_ip():
    """取本机在局域网里的地址。不真正发包，只是让系统挑一张出口网卡。"""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


def main():
    argv = sys.argv[1:]
    lan = "--lan" in argv
    auth = None
    port = 8080

    for i, a in enumerate(argv):
        if a.startswith("--auth="):
            auth = a.split("=", 1)[1]
        elif a == "--auth" and i + 1 < len(argv):
            auth = argv[i + 1]
        elif a.isdigit():
            port = int(a)

    host = "0.0.0.0" if lan else "127.0.0.1"
    Handler.auth = auth

    print(f"serving  {host}:{port}   (Ctrl+C 停止)")
    print(f"  本机    http://127.0.0.1:{port}/")
    if lan:
        print(f"  局域网  http://{lan_ip()}:{port}/")
        print("  首次运行 Windows 会弹防火墙提示，勾「专用网络」允许即可")
        if not auth:
            print("  注意：同网段任何人都能打开这个地址，演示完请立刻 Ctrl+C")
    if auth:
        print(f"  口令    {auth.split(':', 1)[0]} / ****（浏览器会弹登录框；HTTP 明文，只防误点）")

    ThreadingHTTPServer((host, port), Handler).serve_forever()


if __name__ == "__main__":
    main()
