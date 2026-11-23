"""开发服务器：禁用缓存，保证改了 css/js 刷新即见。
比 `python -m http.server` 多两件事：
  1. 不发缓存头（否则 file:// 那套缓存坑会换成 http:// 再来一遍）
  2. 可选 --lan 绑定 0.0.0.0，让同一个校园网里的手机/同学直接访问

用法：
  python serve.py                # 127.0.0.1:8080，仅本机
  python serve.py 8081           # 换端口
  python serve.py 8080 --lan     # 局域网可访问，启动后会打印本机内网 IP
"""

import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stdout.write("  " + (fmt % args) + "\n")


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
    flags = [a for a in sys.argv[1:] if a.startswith("--")]
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    port = int(args[0]) if args else 8080
    lan = "--lan" in flags
    host = "0.0.0.0" if lan else "127.0.0.1"

    print(f"serving  {host}:{port}   (Ctrl+C 停止)")
    print(f"  本机    http://127.0.0.1:{port}/")
    if lan:
        print(f"  局域网  http://{lan_ip()}:{port}/")
        print("  首次运行 Windows 会弹防火墙提示，勾「专用网络」允许即可")
    ThreadingHTTPServer((host, port), NoCacheHandler).serve_forever()


if __name__ == "__main__":
    main()
