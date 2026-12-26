#!/usr/bin/env bash
# La Sombra del Leviatán: hace el tráiler entero, de las tomas a los vídeos revisados.
# Uso:  bash herramientas/trailer/todo.sh carpeta [pieza…]     (sin piezas, todas)
#      IDIOMA=en bash herramientas/trailer/todo.sh carpeta master     en inglés y sin voces (idioma.js): master.en.mp4
# En la carpeta quedan: tomas/ (cuadros rodados, unos 9 GB), pistas/pieza/ (sonido por pistas) y los .mp4, .srt y revision.txt
set -e
AQ="$(cd "$(dirname "$0")" && pwd)"; SAL="$(mkdir -p "$1" && cd "$1" && pwd)"; shift
I="${IDIOMA:-es}"; [ "$I" = es ] && S="" || S=".$I"
PIEZAS="${*:-master sin_textos teaser vertical bucle A_9x16 A_4x5 A_1x1 B_9x16 B_4x5 B_1x1 limpia}"
T="$SAL/tomas$S"; [ -f "$T/ab1.json" ] || node "$AQ/rodar.js" "$T" --idioma $I
for p in $PIEZAS; do
 b=$p; x=""; [ "$p" = sin_textos ] && b=master && x="--sin-texto"
 node "$AQ/montar.js" $b - "$SAL/$b$S.json" --datos --idioma $I
 [ -f "$SAL/pistas/$b$S/mezcla.wav" ] || node "$AQ/sonar.js" $b "$T" "$SAL/pistas/$b$S" --idioma $I | grep -v tramo
 node "$AQ/montar.js" $b "$T" "$SAL/$p$S.mp4" --sonido "$SAL/pistas/$b$S/mezcla.wav" --idioma $I $x
 [ -z "$x" ] && node "$AQ/subtitulos.js" "$SAL/$b$S.json" "$SAL/$p"
 python3 "$AQ/revisar.py" "$SAL/$p$S.mp4" "$SAL/$b$S.json" | tee -a "$SAL/revision.txt" || true
done
