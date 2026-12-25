#!/usr/bin/env bash
# La Sombra del Leviatán: hace el tráiler entero, de las tomas a los vídeos revisados.
# Uso:  bash herramientas/trailer/todo.sh carpeta [pieza…]     (sin piezas, todas)
# En la carpeta quedan: tomas/ (cuadros rodados, unos 9 GB), pistas/pieza/ (sonido por pistas) y los .mp4, .srt y revision.txt
set -e
AQ="$(cd "$(dirname "$0")" && pwd)"; SAL="$(mkdir -p "$1" && cd "$1" && pwd)"; shift
PIEZAS="${*:-master sin_textos teaser vertical bucle A_9x16 A_4x5 A_1x1 B_9x16 B_4x5 B_1x1 limpia}"
[ -f "$SAL/tomas/ab1.json" ] || node "$AQ/rodar.js" "$SAL/tomas"
for p in $PIEZAS; do
 b=$p; x=""; [ "$p" = sin_textos ] && b=master && x="--sin-texto"
 node "$AQ/montar.js" $b - "$SAL/$b.json" --datos
 [ -f "$SAL/pistas/$b/mezcla.wav" ] || node "$AQ/sonar.js" $b "$SAL/tomas" "$SAL/pistas/$b" | grep -v tramo
 node "$AQ/montar.js" $b "$SAL/tomas" "$SAL/$p.mp4" --sonido "$SAL/pistas/$b/mezcla.wav" $x
 [ -z "$x" ] && node "$AQ/subtitulos.js" "$SAL/$b.json" "$SAL/$p"
 python3 "$AQ/revisar.py" "$SAL/$p.mp4" "$SAL/$b.json" | tee -a "$SAL/revision.txt" || true
done
