"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { motion } from "framer-motion"

export function CategoryBreakdown3D() {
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
    camera.position.set(0, 5, 10)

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

    // Create 3D pie chart for category breakdown
    const categoryData = [
      { name: "Whiskey", value: 35, color: 0x7b021d },
      { name: "Vodka", value: 20, color: 0xb02747 },
      { name: "Beer", value: 15, color: 0xd83159 },
      { name: "Wine", value: 15, color: 0xe05777 },
      { name: "Tequila", value: 10, color: 0xe87d95 },
      { name: "Gin", value: 5, color: 0xf0a3b3 },
    ]

    const radius = 3
    const depth = 0.5
    const segments = 32
    const pieSegments = []
    const textLabels = []

    // Calculate total value
    const totalValue = categoryData.reduce((sum, category) => sum + category.value, 0)

    // Create pie segments
    let startAngle = 0
    categoryData.forEach((category, index) => {
      const angle = (category.value / totalValue) * Math.PI * 2
      const endAngle = startAngle + angle

      // Create pie segment geometry
      const shape = new THREE.Shape()
      shape.moveTo(0, 0)
      shape.arc(0, 0, radius, startAngle, endAngle, false)
      shape.lineTo(0, 0)

      const extrudeSettings = {
        steps: 1,
        depth: depth,
        bevelEnabled: false,
      }

      const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings)
      const material = new THREE.MeshPhongMaterial({
        color: category.color,
        specular: 0xffffff,
        shininess: 100,
      })

      const segment = new THREE.Mesh(geometry, material)
      segment.rotation.x = -Math.PI / 2

      // Add to scene and store reference
      scene.add(segment)
      pieSegments.push({
        mesh: segment,
        startAngle,
        endAngle,
        category,
      })

      // Create text label
      const midAngle = startAngle + angle / 2
      const labelX = Math.cos(midAngle) * (radius + 0.5)
      const labelZ = Math.sin(midAngle) * (radius + 0.5)

      const canvas = document.createElement("canvas")
      const context = canvas.getContext("2d")
      canvas.width = 128
      canvas.height = 64

      if (context) {
        context.fillStyle = "#F5F5DA"
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.font = "16px Arial"
        context.fillStyle = "#7B021D"
        context.textAlign = "center"
        context.fillText(category.name, canvas.width / 2, 24)
        context.fillText(`${category.value}%`, canvas.width / 2, 48)
      }

      const texture = new THREE.CanvasTexture(canvas)
      const labelMaterial = new THREE.SpriteMaterial({ map: texture })
      const label = new THREE.Sprite(labelMaterial)
      label.position.set(labelX, depth / 2, labelZ)
      label.scale.set(2, 1, 1)

      scene.add(label)
      textLabels.push(label)

      startAngle = endAngle
    })

    // Animation function
    let time = 0
    const animate = () => {
      requestAnimationFrame(animate)

      time += 0.005

      // Animate pie segments
      pieSegments.forEach((segment, index) => {
        const hoverEffect = Math.sin(time + index) * 0.1
        segment.mesh.position.y = hoverEffect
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
      pieSegments.forEach((segment) => {
        segment.mesh.geometry.dispose()
        segment.mesh.material.dispose()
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
