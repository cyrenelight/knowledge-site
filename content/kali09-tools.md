# 工具大全：588 个 Kali 工具速查

> 下面是 Kali 官方工具页的**完整分类清单**（数据抓自 kali.org/tools）。
> 常用工具加了中文一句话说明；没标注的去官网看详细用法。

共 **588** 个工具 · **37** 个分类

::: tip 怎么用这一页
**按「我要做什么」找分类，别按名字找。**

不知道自己该用哪个？先看 [第 4 篇：信息收集](kali03-info.html)。
:::

## Host Information（3）

| 工具 | 说明 |
|---|---|
| `spiderfoot` | 自动化 OSINT |

其它：`metagoofil` · `spiderfoot-cli`

## Identity Information（7）

| 工具 | 说明 |
|---|---|
| `sherlock` | 按用户名查社交账号 |

其它：`email2phonenumber` · `emailharvester` · `instaloader` · `linkedin2username` · `photon` · `tookie-osint`

## Network Information（8）

| 工具 | 说明 |
|---|---|
| `amass` | 子域名枚举 |
| `nmap` | 端口与服务扫描，入门第一工具 |
| `zenmap` | nmap 的图形界面 |
| `theHarvester` | 收集邮箱、子域名 |

其它：`autorecon` · `dmitry` · `legion` · `unicornscan`

## Network Information: DNS（6）

| 工具 | 说明 |
|---|---|
| `dnsrecon` | DNS 侦察 |
| `dnsenum` | DNS 枚举 |
| `massdns` | 高速 DNS 解析 |

其它：`dnsmap` · `dnstracer` · `dnswalk`

## Web Scanning（21）

| 工具 | 说明 |
|---|---|
| `dirb` | 目录爆破（老牌） |
| `feroxbuster` | 递归目录扫描 |
| `ffuf` | 目录/参数爆破（快） |
| `gobuster` | 目录爆破 |
| `recon-ng` | 侦察框架 |
| `wfuzz` | Web 模糊测试 |

其它：`assetfinder` · `arjun` · `dirbuster` · `dirsearch` · `finalrecon` · `findomain` · `gospider` · `lbd` · `parsero` · `subfinder` · `sublist3r` · `uniscan-gui` · `urlcrazy` · `uro` · `wpprobe`

## Vulnerability Scanning（6）

| 工具 | 说明 |
|---|---|
| `nmap` | 端口与服务扫描，入门第一工具 |
| `zenmap` | nmap 的图形界面 |

其它：`CAT` · `gvm-start` · `heartleech` · `owasp-mantra-ff`

## Web Vulnerability Scanning（32）

| 工具 | 说明 |
|---|---|
| `burpsuite` | Web 抓包改包主力 |
| `nikto` | Web 服务器体检 |
| `nuclei` | 模板化漏洞扫描 |
| `skipfish` | Web 扫描 |
| `whatweb` | 识别网站技术栈 |
| `wpscan` | WordPress 扫描 |
| `zaproxy` | OWASP ZAP，burp 的替代 |

其它：`caido` · `caido-cli` · `crlfuzz` · `davtest` · `joomscan` · `paros` · `sstimap` · `subjack` · `tinja` · `wapiti` · `watobo` · `wcvs` · `webscarab` · `bettercap` · `bluelog` · `bluesnarfer` · `btscanner` · `blueranger` · `fang` · `spooftooph` · `ubertooth-util` · `asleap` · `kismet` · `sparrow-wifi` · `wash`

## Radio Frequency（112）

| 工具 | 说明 |
|---|---|
| `burpsuite` | Web 抓包改包主力 |
| `dirb` | 目录爆破（老牌） |
| `ffuf` | 目录/参数爆破（快） |
| `gobuster` | 目录爆破 |
| `maltego` | 关系图谱情报分析 |
| `nmap` | 端口与服务扫描，入门第一工具 |
| `recon-ng` | 侦察框架 |
| `zenmap` | nmap 的图形界面 |
| `gdb` | 调试器 |
| `ghidra` | 逆向工程（NSA 开源） |
| `radare2` | 逆向框架 |
| `searchsploit` | 查 Exploit-DB 漏洞库 |
| `setoolkit` | 社会工程学工具包 |
| `metasploit-framework` | 漏洞利用框架 |
| `sqlmap` | SQL 注入自动化 |
| `commix` | 命令注入自动化 |
| `armitage` | Metasploit 图形前端 |
| `xsser` | XSS 检测 |
| `weevely` | PHP 后门管理 |
| `crackmapexec` | 内网横向（AD 常用） |
| `impacket-scripts` | Windows 协议工具集 |
| `mimikatz` | Windows 凭据提取 |
| `shellter` | shellcode 注入 |
| `veil` | 生成免杀 payload |

其它：`hackrf_info` · `gnuradio` · `gqrx` · `chirp` · `rfcat` · `photon` · `bettercap` · `caido` · `dirbuster` · `legion` · `code-oss` · `donut` · `sickle-pdk` · `wixl` · `wmic` · `wmis` · `pyinstaller` · `olevba` · `olefile` · `afl-fuzz` · `bed` · `generic_chunked` · `generic_listen_tcp` · `generic_send_tcp` · `generic_send_udp` · `sfuzz` · `msf-nasm_shell` · `msfvenom` · `msfpc` · `shellnoob` · `clang` · `clang++` · `edb` · `ollydbg` · `gef` · `cstool` · `rizin` · `cutter` · `apktool` · `bytecode-viewer` · `jadx-gui` · `javasnoop` · `jd-gui` · `d2j-dex2jar` · `pompem` · `exploitdb-papers` · `dns-rebind` · `gophish-start` · `sqlninja` · `sqlsus` · `jsql` · `jboss-linux` · `jboss-win` · `evilgrade` · `beef-xss-start` · `nishang` · `powersploit` · `laudanum` · `phpggc` · `seclists` · `webacoo` · `webshells` · `backdoor-factory` · `cymothoa` · `lynis` · `peass` · `linpeas` · `winpeas` · `unix-privesc-check` · `bloodyad` · `evil-winrm` · `evil-winrm-py` · `netexec` · `passing-the-hash` · `rubeus` · `smbmap` · `xfreerdp3` · `sniffjoke` · `ftest` · `fragrouter` · `macchanger` · `outguess` · `steghide` · `stegosuite` · `stegsnow` · `exe2hex` · `ccrypt` · `padbuster`

## OS Credential Dumping（5）

| 工具 | 说明 |
|---|---|
| `mimikatz` | Windows 凭据提取 |

其它：`chntpw` · `creddump7` · `rubeus` · `samdump2`

## Hash Identification（2）

| 工具 | 说明 |
|---|---|
| `hashid` | 识别哈希类型 |

其它：`hash-identifier`

## Password Profiling & Wordlists（10）

| 工具 | 说明 |
|---|---|
| `cewl` | 从网站抓词生成字典 |
| `crunch` | 生成字典 |

其它：`bopscrk` · `maskgen` · `policygen` · `rsmangler` · `seclists` · `statsgen` · `twofi` · `wordlists`

## Brute Force（12）

| 工具 | 说明 |
|---|---|
| `crackmapexec` | 内网横向（AD 常用） |
| `hydra` | 在线口令爆破（慎用） |
| `medusa` | 并行口令爆破 |
| `ncrack` | 网络认证破解 |

其它：`CAT` · `crowbar` · `hydra-gtk` · `legba` · `netexec` · `patator` · `sqldict` · `thc-pptp-bruter`

## Password Cracking（13）

| 工具 | 说明 |
|---|---|
| `hashcat` | GPU 密码破解 |
| `john` | 离线密码破解 |
| `johnny` | john 的图形界面 |

其它：`cmospwd` · `crackle` · `fcrackzip` · `ophcrack` · `ophcrack-cli` · `rcrack` · `rcracki_mt` · `sipcrack` · `sucrack` · `truecrack`

## Unsecured Credentials（2）

其它：`gitxray` · `trufflehog`

## WiFi Credential Access（13）

| 工具 | 说明 |
|---|---|
| `aircrack-ng` | 无线 WPA 破解套件 |

其它：`airgeddon` · `bully` · `cowpatty` · `eapmd5pass` · `fern-wifi-cracker` · `freeradius` · `pixiewps` · `reaver` · `wifi-honey` · `wifiphisher` · `wifite` · `xspy`

## VoIP Credential Access（22）

| 工具 | 说明 |
|---|---|
| `responder` | LLMNR/NBT-NS 投毒 |
| `cewl` | 从网站抓词生成字典 |
| `crunch` | 生成字典 |
| `hashcat` | GPU 密码破解 |
| `hydra` | 在线口令爆破（慎用） |
| `john` | 离线密码破解 |
| `medusa` | 并行口令爆破 |
| `ncrack` | 网络认证破解 |

其它：`svcrack` · `enumiax` · `mfcuk` · `mfoc` · `mfterm` · `mifare-classic-format` · `nfc-list` · `nfc-mfclassic` · `kerberoast` · `krbrelayx` · `hydra-gtk` · `ophcrack` · `wordlists` · `netexec`

## Network Service Discovery（8）

| 工具 | 说明 |
|---|---|
| `amass` | 子域名枚举 |
| `masscan` | 超高速端口扫描 |
| `nmap` | 端口与服务扫描，入门第一工具 |
| `zenmap` | nmap 的图形界面 |

其它：`autorecon` · `sctpscan` · `unicornscan` · `ike-scan`

## SSL / TLS（6）

其它：`sslscan` · `sslyze` · `tlssled` · `snmp-check` · `braa` · `onesixtyone`

## Network Sniffing（12）

| 工具 | 说明 |
|---|---|
| `wireshark` | 图形抓包分析 |
| `tcpdump` | 命令行抓包 |

其它：`above` · `arpspoof` · `darkstat` · `dnschef` · `driftnet` · `dsniff` · `hexinject` · `netsniff-ng` · `scapy` · `tcpflow`

## Remote System Discovery（7）

| 工具 | 说明 |
|---|---|
| `fierce` | DNS 扫描 |

其它：`arping` · `arpwatch` · `atk6-thcping6` · `fping` · `hping3` · `p0f`

## Account Discovery（2）

其它：`apache-users` · `smtp-user-enum`

## Network Share Discovery（7）

| 工具 | 说明 |
|---|---|
| `crackmapexec` | 内网横向（AD 常用） |
| `enum4linux` | SMB/NetBIOS 枚举 |
| `smbclient` | SMB 客户端 |

其它：`enum4linux-ng` · `nbtscan` · `netexec` · `smbmap`

## Process Discovery（2）

其它：`pspy` · `pspy-binaries`

## System Network Configuration Discovery（8）

其它：`0trace.sh` · `ass` · `cdp` · `intrace` · `netdiscover` · `netmask` · `sara` · `yersinia`

## Network Security Appliances（12）

| 工具 | 说明 |
|---|---|
| `wafw00f` | 检测 WAF |

其它：`firewalk` · `tcpreplay` · `impacket-mssqlclient` · `mdb-sql` · `oscanner` · `sidguess` · `sqlitebrowser` · `tnscmd10g` · `mxcheck` · `smtp-user-enum` · `swaks`

## Cisco Tools（5）

其它：`cge.pl` · `cisco-ocs` · `cisco-torch` · `copy-router-config.pl` · `merge-router-config.pl`

## Active Directory（60）

| 工具 | 说明 |
|---|---|
| `bloodhound` | AD 攻击路径可视化 |
| `amass` | 子域名枚举 |
| `masscan` | 超高速端口扫描 |
| `nmap` | 端口与服务扫描，入门第一工具 |
| `zenmap` | nmap 的图形界面 |
| `wireshark` | 图形抓包分析 |
| `tcpdump` | 命令行抓包 |
| `fierce` | DNS 扫描 |
| `enum4linux` | SMB/NetBIOS 枚举 |
| `crackmapexec` | 内网横向（AD 常用） |
| `impacket-scripts` | Windows 协议工具集 |
| `mimikatz` | Windows 凭据提取 |
| `ettercap` | 中间人攻击 |

其它：`azurehound` · `bloodhound-python` · `bloodhound-ce-python` · `ldeep` · `sharphound` · `protos-sip` · `rtpbreak` · `rtpinsertsound` · `rtpmixsound` · `siparmyknife` · `sipp` · `sippts` · `sipsak` · `svcrash` · `svmap` · `svreport` · `svwar` · `voiphopper` · `ohrwurm` · `hping3` · `arping` · `netdiscover` · `evil-winrm` · `evil-winrm-py` · `netexec` · `passing-the-hash` · `rubeus` · `smbmap` · `xfreerdp3` · `impacket-smbexec` · `impacket-psexec` · `rdesktop` · `httrack` · `ettercap-text-only` · `evilginx2` · `fiked` · `fluxion` · `mitmproxy` · `mitm6` · `ssldump` · `sslsplit` · `sslsniff` · `wifipumpkin3` · `ferret-sidejack` · `hamster-sidejack` · `copy-router-config.pl` · `merge-router-config.pl`

## Application Layer Protocol（8）

| 工具 | 说明 |
|---|---|
| `crackmapexec` | 内网横向（AD 常用） |
| `impacket-scripts` | Windows 协议工具集 |
| `smbclient` | SMB 客户端 |

其它：`cadaver` · `evil-winrm` · `minicom` · `netexec` · `xfreerdp3`

## Non-Application Layer Protocol（7）

| 工具 | 说明 |
|---|---|
| `ncat` | netcat 增强版，网络工具瑞士军刀 |
| `socat` | 高级端口转发 |

其它：`dbd` · `penelope` · `powercat` · `sbd` · `termineter`

## Protocol Tunneling（44）

| 工具 | 说明 |
|---|---|
| `chisel` | HTTP 隧道 |
| `proxychains4` | 让程序走代理链 |
| `armitage` | Metasploit 图形前端 |
| `metasploit-framework` | 漏洞利用框架 |
| `powershell-empire` | PowerShell 后渗透框架 |

其它：`chisel-common-binaries` · `dns2tcpc` · `dns2tcpd` · `dnscat` · `iodine-client-start` · `ligolo-agent` · `ligolo-proxy` · `ligolo-mp` · `ligolo-mp-client` · `ligolo-ng-common-binaries` · `miredo` · `proxytunnel` · `ptunnel` · `pwnat` · `sshuttle` · `sslh` · `stunnel4` · `udptunnel` · `adaptixclient` · `adaptixserver` · `havoc` · `hoaxshell` · `koadic` · `starkiller-start` · `villain` · `impacket-smbserver` · `goshs` · `raven` · `dhcpig` · `goldeneye` · `iaxflood` · `inviteflood` · `mdk3` · `rtpflood` · `siege` · `slowhttptest` · `t50` · `thc-ssl-dos` · `scapy`

## Digital Forensics（9）

| 工具 | 说明 |
|---|---|
| `dcfldd` | 带哈希的磁盘镜像 |

其它：`dc3dd` · `hexwalk` · `missidentify` · `readpst` · `reglookup` · `regripper` · `undbx` · `vinetto`

## Forensic Carving Tools（17）

| 工具 | 说明 |
|---|---|
| `foremost` | 文件雕刻恢复 |

其它：`ext3grep` · `ext4magic` · `extundelete` · `magicrescue` · `myrescue` · `pasco` · `photorec` · `readpe` · `recoverdm` · `recoverjpeg` · `rifiuti` · `rifiuti2` · `safecopy` · `scalpel` · `scrounge-ntfs` · `testdisk`

## Forensic Imaging Tools（6）

| 工具 | 说明 |
|---|---|
| `dcfldd` | 带哈希的磁盘镜像 |

其它：`affcat` · `dc3dd` · `dd_rescue` · `ewfacquire` · `guymager`

## PDF Forensics Tools（2）

其它：`pdfid` · `pdf-parser`

## Sleuth Kit Suite（45）

| 工具 | 说明 |
|---|---|
| `autopsy` | 磁盘取证图形工具 |
| `binwalk` | 固件拆解 |
| `foremost` | 文件雕刻恢复 |

其它：`blkcalc` · `blkcat` · `blkls` · `blkstat` · `ffind` · `fls` · `fsstat` · `grokevt-addlog` · `grokevt-builddb` · `grokevt-findlogs` · `grokevt-parselog` · `grokevt-ripdll` · `hfind` · `icat` · `ifind` · `ils` · `img_cat` · `img_stat` · `istat` · `jcat` · `jls` · `mactime` · `mmcat` · `mmls` · `mmstat` · `sigfind` · `sorter` · `srch_strings` · `tsk_comparedir` · `tsk_gettimes` · `tsk_loaddb` · `tsk_recover` · `binwalk3` · `bulk_extractor` · `chkrootkit` · `galleta` · `hashdeep` · `rkhunter` · `ssdeep` · `unhide` · `xplico-webui-start` · `yara`

## Reporting Tools（13）

| 工具 | 说明 |
|---|---|
| `maltego` | 关系图谱情报分析 |

其它：`cherrytree` · `dradis-start` · `faraday-start` · `obsidian` · `pipal` · `recordmydesktop` · `redeye-start` · `cutycapt` · `eyewitness` · `witnessme` · `juice-shop-start` · `dvwa-start`

## System Services（34）

其它：`beef-xss-start` · `beef-xss-stop` · `defectdojo-start` · `defectdojo-stop` · `dradis-start` · `dradis-stop` · `dvwa-start` · `dvwa-stop` · `faraday-start` · `faraday-stop` · `gophish-start` · `gophish-stop` · `gvm-check-setup` · `gvm-setup` · `gvm-start` · `gvm-stop` · `juice-shop-start` · `juice-shop-stop` · `portspoof-start` · `portspoof-stop` · `redeye-start` · `redeye-stop` · `starkiller-start` · `starkiller-stop` · `xplico-webui-start` · `xplico-webui-stop` · `arsenal-ng` · `code-oss` · `gemini-cli` · `hexstrike_server` · `kali-tweaks` · `pwsh` · `shell-gpt` · `tailscale`

## 相关

- [Kali 学习路线](kali00-track.html)
- [第 4 篇：信息收集](kali03-info.html)
- [第 5 篇：Web 测试](kali04-web.html)