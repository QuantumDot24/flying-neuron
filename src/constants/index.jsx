// constants.ts
import projectYadraCore from "../assets/yadra_core.png";
import projectYadraQwen from "../assets/yadra_qwen.jpg";
import projectYadraKoVa from "../assets/yadra_kova.png";
import projectYadraTrain from "../assets/yadra_train.jpg";

import pythonSVG from "../assets/python.svg";
import pytorchSVG from "../assets/pytorch.svg";
import cudaSVG from "../assets/nvidia.svg";
import vulkanSVG from "../assets/vulkan.svg";
import kotlinSVG from "../assets/kotlin.svg";
import javaSVG from "../assets/java.svg";
import androidSVG from "../assets/android.svg";
import springSVG from "../assets/spring.svg";
import cppSVG from "../assets/cplusplus.svg";
import nnapiSVG from "../assets/android.svg";

export const NAVIGATION_LINKS = [
  { label: "About", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Ángel López",
  role: "GPU & Systems Engineer",
  subheading:
    "Self-taught builder of inference and training engines from scratch in C++, Vulkan, and CUDA. No frameworks in the critical path — just custom kernels, memory pools, and dispatch graphs designed to run fast on real hardware, from mobile GPUs to NVIDIA Tensor Cores.",
};

export const PROJECTS = [
  {
    id: 1,
    title: "YadraCore",
    description:
      "Custom deep learning engine — training and inference — built from scratch on Vulkan compute shaders. Features a proprietary .yet serialization format and a shared codebase that runs on both Android and PC. Designed for efficiency on resource-constrained hardware.",
    techStack: ["C++", "Vulkan", "Python", "Custom Runtime"],
    imgSrc: projectYadraCore,
    imgFit: "code",
    accentColor: "#E63946",
    link: "#",
  },
  {
    id: 2,
    title: "YadraQwen",
    description:
      "Android app running quantized Qwen3 0.6B fully on-device via YadraCore. 100% local inference through Vulkan — no cloud dependency, no internet required.",
    techStack: ["Kotlin", "Android", "Vulkan", "LLM", "Quantization"],
    imgSrc: projectYadraQwen,
    imgFit: "phone",
    accentColor: "#7F52FF",
    link: "https://github.com/QuantumDot24/YadraQwen",
  },
  {
    id: 3,
    title: "YadraKoVa",
    description:
      "CUDA-native deep learning engine built from scratch in C++23 for NVIDIA GPUs, a PyTorch-style C++ API, and CUDA Graph-based execution pipelines.",
    techStack: ["C++23", "CUDA", "Tensor Cores", "WMMA", "Deep Learning"],
    imgSrc: projectYadraKoVa,
    imgFit: "code",
    accentColor: "#76B900",
    link: "https://github.com/QuantumDot24/YadraKoVa",
  },
  {
    id: 4,
    title: "YadraTrain",
    description:
      "On-device neural network training framework for Android (Mali GPU), built on YadraCore's Vulkan backend. Full pipeline validated end-to-end: MNIST, Fashion-MNIST, CIFAR-10, and autoencoder training entirely on-device, no cloud required.",
    techStack: ["Android", "Vulkan", "C++", "On-Device Training", "GLSL"],
    imgSrc: projectYadraTrain,
    imgFit: "phone",
    accentColor: "#3B82F6",
    link: "https://github.com/QuantumDot24/YadraTrain",
  },
];

export const SKILLS = {
  compute: {
    title: "GPU / Compute",
    subtitle: "Low-level acceleration",
    items: [
      { name: "Vulkan", icon: vulkanSVG, color: "#E63946" },    // 🔴 Rojo
      { name: "CUDA", icon: cudaSVG, color: "#76B900" },        // 🟢 Verde
    ],
  },
  ml: {
    title: "ML / Edge AI",
    subtitle: "Training & Inference",
    items: [
      { name: "PyTorch", icon: pytorchSVG, color: "#EE4C2C" },  // 🟠 Naranja
      { name: "NNAPI", icon: nnapiSVG, color: "#3DDC84" },      // 🟢 Verde
    ],
  },
  core: {
    title: "Core Languages",
    subtitle: "Foundation",
    items: [
      { name: "C++", icon: cppSVG, color: "#00599C" },          // 🔵 Azul
      { name: "Python", icon: pythonSVG, color: "#3776AB" },    // 🔵 Azul
      { name: "Kotlin", icon: kotlinSVG, color: "#7F52FF" },    // 🟣 Morado
      { name: "Java", icon: javaSVG, color: "#f89820" },        // 🟠 Naranja
    ],
  },
  platforms: {
    title: "Platforms",
    subtitle: "Deployment",
    items: [
      { name: "Android", icon: androidSVG, color: "#3DDC84" },  // 🟢 Verde
      { name: "Spring", icon: springSVG, color: "#6DB33F" },    // 🟢 Verde
    ],
  },
};