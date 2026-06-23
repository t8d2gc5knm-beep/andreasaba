$ErrorActionPreference = "Continue"
$base = "https://www.architettosaba.it"
$root = "C:\Users\fader\OneDrive\Desktop\andrea-saba\src\assets\images"

# slug | source path | destination subfolder/file
$assets = @(
  # --- project covers (14) ---
  @("/images/showroom-sarda-infissi/showroom-si-1.jpg",                       "projects/showroom-sarda-infissi-cover.jpg"),
  @("/images/complesso-residenziale-oristano/enscape_oristano-7.jpg",        "projects/complesso-oristano-cover.jpg"),
  @("/images/casa-ky/casa-ky-1.jpg",                                          "projects/casa-ky-cover.jpg"),
  @("/images/bnb-il-verdone/b-b-il-verdone-1.jpg",                            "projects/bnb-il-verdone-cover.jpg"),
  @("/images/appartamento-mc/appartamento-mc-1.jpg",                          "projects/appartamento-mc-cover.jpg"),
  @("/images/2024/01/02/progetto--angves.png",                               "projects/attico-av-cover.png"),
  @("/images/casa-zp/casa-zp-10.jpeg",                                        "projects/appartamento-zp-cover.jpeg"),
  @("/images/casa-ej/casa-ej-2.jpg",                                          "projects/casa-ej-cover.jpg"),
  @("/images/2023/12/01/progetto-architetto-saba-sassari-pef.png",           "projects/casa-pf-cover.png"),
  @("/images/2023/12/01/progetto-architetto-saba-sassari-av.png",            "projects/casa-av-cover.png"),
  @("/images/2023/12/01/progetto-architetto-saba-sassari-mv.png",            "projects/appartamento-mv-cover.png"),
  @("/images/2023/12/01/progetto-architetto-saba-sassari-mgc.png",           "projects/casa-mgc-cover.png"),
  @("/images/2023/12/01/progetto-architetto-saba-sassari-dc.png",            "projects/casa-edc-cover.png"),
  @("/images/2023/12/01/progetto-architetto-saba-sassari-bs.png",            "projects/appartamento-bs-cover.png"),
  # --- hero candidates (extra gallery shots, high res) ---
  @("/images/casa-ky/casa-ky-3.jpg",                                          "projects/casa-ky-hero.jpg"),
  @("/images/bnb-il-verdone/b-b-il-verdone-3.jpg",                            "projects/bnb-il-verdone-hero.jpg"),
  # --- profile + team ---
  @("/images/2023/12/09/architetto-andrea-saba.jpeg",                         "team/andrea-saba.jpeg"),
  @("/images/2023/12/22/alberto-ganau-ingegnere.jpg",                         "team/alberto-ganau.jpg"),
  @("/images/2023/12/22/daniela-sotgiu-geometra.jpg",                         "team/daniela-sotgiu.jpg"),
  @("/images/2023/12/22/pacifica-andrisani-architetto.jpg",                   "team/pacifica-andrisani.jpg"),
  @("/images/carlo-caria-architetto-grafico-renderista.jpg",                  "team/carlo-caria.jpg")
)

$ok = 0; $fail = 0
foreach ($a in $assets) {
  $src = $base + $a[0]
  $dest = Join-Path $root $a[1]
  try {
    Invoke-WebRequest -Uri $src -OutFile $dest -TimeoutSec 30 -UseBasicParsing
    $sz = (Get-Item $dest).Length
    Write-Output ("OK   {0,8} bytes  {1}" -f $sz, $a[1])
    $ok++
  } catch {
    Write-Output ("FAIL {0}  -> {1}" -f $a[0], $_.Exception.Message)
    $fail++
  }
}
Write-Output "==== DONE: $ok ok, $fail failed ===="
