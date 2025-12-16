"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { motion } from "framer-motion"

export function InventoryLevels3D() {
  const containerRef = useRef(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current) return

    // Create scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf5f5da) // Ivory cream background

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.set(5, 5, 5)

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    containerRef.current.appendChild(renderer.domElement)

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 10, 7)
    scene.add(directionalLight)

    // Add grid helper
    const gridHelper = new THREE.GridHelper(10, 10, 0x7b021d, 0x7b021d)
    scene.add(gridHelper)

    // Create 3D bars for inventory levels
    const categories = [
      { name: "Whiskey", stock: 120, color: 0x7b021d },
      { name: "Vodka", stock: 85, color: 0xb02747 },
      { name: "Beer", stock: 150, color: 0xd83159 },
      { name: "Wine", stock: 65, color: 0xe05777 },
      { name: "Tequila", stock: 45, color: 0xe87d95 },
      { name: "Gin", stock: 30, color: 0xf0a3b3 },
    ]

    const barWidth = 1
    const barDepth = 1
    const spacing = 1.5
    const maxHeight = 5

    const bars = []
    const textLabels = []

    categories.forEach((category, index) => {
      // Calculate normalized height
      const height = (category.stock / 150) * maxHeight

      // Create bar geometry and material
      const geometry = new THREE.BoxGeometry(barWidth, height, barDepth)
      const material = new THREE.MeshPhongMaterial({
        color: category.color,
        transparent: true,
        opacity: 0.8,
        specular: 0xffffff,
        shininess: 100,
      })

      // Create mesh and position it
      const bar = new THREE.Mesh(geometry, material)
      const xPos = (index - (categories.length - 1) / 2) * spacing
      bar.position.set(xPos, height / 2, 0)

      // Add to scene and store reference
      scene.add(bar)
      bars.push(bar)

      // Create text label
      const canvas = document.createElement("canvas")
      const context = canvas.getContext("2d")
      canvas.width = 128
      canvas.height = 64

      if (context) {
        context.fillStyle = "#F5F5DA"
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.font = "24px Arial"
        context.fillStyle = "#7B021D"
        context.textAlign = "center"
        context.fillText(category.name, canvas.width / 2, 24)
        context.fillText(category.stock.toString(), canvas.width / 2, 48)
      }

      const texture = new THREE.CanvasTexture(canvas)
      const labelMaterial = new THREE.SpriteMaterial({ map: texture })
      const label = new THREE.Sprite(labelMaterial)
      label.position.set(xPos, height + 0.5, 0)
      label.scale.set(1.5, 0.75, 1)

      scene.add(label)
      textLabels.push(label)
    })

    // Animation function
    const animate = () => {
      requestAnimationFrame(animate)

      // Rotate bars slightly for animation effect
      bars.forEach((bar) => {
        bar.rotation.y += 0.005
      })

      controls.update()
      renderer.render(scene, camera)
    }

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return

      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }

    window.addEventListener("resize", handleResize)

    // Start animation
    animate()
    setLoading(false)

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }

      // Dispose resources
      bars.forEach((bar) => {
        bar.geometry.dispose()
        bar.material.dispose()
      })

      textLabels.forEach((label) => {
        label.material.map.dispose()
        label.material.dispose()
      })
    }
  }, [])

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-ivory-50 rounded-md">
          <div className="animate-spin h-8 w-8 border-4 border-wine-800 rounded-full border-t-transparent"></div>
        </div>
      )}
      <motion.div
        ref={containerRef}
        className="w-full h-full rounded-md overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      ></motion.div>
    </div>
  )
}
