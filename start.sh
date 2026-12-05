#!/data/data/com.termux/files/usr/bin/bash
IP=$(ip route get 1.1.1.1 2>/dev/null | awk '{print $7; exit}')
echo "⚡ IZRAi Anti-VPN-Stall Server Starting..."
echo "1) Direct File (100% VPN-Proof): file:///storage/emulated/0/Documents/IZRAi_v2/index.html"
echo "2) Local Bypass URL: http://127.0.0"
[ -n "$IP" ] && echo "3) Network IP URL: http://$IP:8888/index.html"
python3 -m http.server 8888 --bind 0.0.0.0
