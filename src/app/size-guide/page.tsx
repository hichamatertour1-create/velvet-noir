import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Size Guide",
    template: "%s | VELVET NOIR",
  },
  description: "Size guide and measurements for VELVET NOIR products.",
};

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Size Guide</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Women's Clothing</h3>
            <table className="w-full text-pearl-muted">
              <thead>
                <tr>
                  <th className="text-left">US Size</th>
                  <th className="text-left">EU Size</th>
                  <th className="text-left">Bust (inches)</th>
                  <th className="text-left">Waist (inches)</th>
                  <th className="text-left">Hip (inches)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>XS</td>
                  <td>32-34</td>
                  <td>32-34</td>
                  <td>24-26</td>
                  <td>34-36</td>
                </tr>
                <tr>
                  <td>S</td>
                  <td>34-36</td>
                  <td>34-36</td>
                  <td>26-28</td>
                  <td>36-38</td>
                </tr>
                <tr>
                  <td>M</td>
                  <td>36-38</td>
                  <td>36-38</td>
                  <td>28-30</td>
                  <td>38-40</td>
                </tr>
                <tr>
                  <td>L</td>
                  <td>38-40</td>
                  <td>38-40</td>
                  <td>30-32</td>
                  <td>40-42</td>
                </tr>
                <tr>
                  <td>XL</td>
                  <td>40-42</td>
                  <td>40-42</td>
                  <td>32-34</td>
                  <td>42-44</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">How to Measure</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Bust: Measure under the armpits around the fullest part of the bust</li>
              <li>Waist: Measure natural waistline, smallest part of the waist</li>
              <li>Hip: Measure around the fullest part of the hips</li>
              <li>Recommendation: Use a flexible measuring tape</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}