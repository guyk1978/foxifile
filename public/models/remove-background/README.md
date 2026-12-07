---
license: mit
library_name: onnx
pipeline_tag: image-segmentation
tags:
  - background-removal
  - birefnet
  - onnx
  - onnxruntime-web
base_model: ZhengPeng7/BiRefNet_lite
---

# BiRefNet-lite 512, int8, for the browser

The background-removal model behind SareeViz's free background remover
(https://sareeviz.com/tools/remove-background). It runs entirely in the visitor's
browser with onnxruntime-web; no photo is uploaded anywhere.

- **Base model:** [BiRefNet_lite](https://huggingface.co/ZhengPeng7/BiRefNet_lite) by
  Zheng Peng et al., MIT licence (see `LICENSE`).
- **Source export:** 512 x 512 ONNX from `studioludens/birefnet-lite-512` (rev 962e679);
  all 139 weight tensors checked identical to `onnx-community/BiRefNet_lite-ONNX`
  (rev de15b22).
- **Changes:** a few graph nodes rewritten so it runs in onnxruntime-web, and weights
  stored as int8. Output matches the original to within 0.0001 mean (CPU) and 0.0003
  (Chrome WebGPU).
- **Files:** `model.onnx.gz.0` to `model.onnx.gz.4` are one gzip stream split in five
  (sha256 of the whole stream 9ac9d60c...3805940); concatenate in order, then gunzip,
  to get `model.onnx`.
- **Input:** 1 x 3 x 512 x 512 float, ImageNet-normalised. **Output:** 1 x 1 x 512 x 512
  mask logits.
